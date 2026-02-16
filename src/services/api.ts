import { supabase } from '../lib/supabase';
import { Pet, UserProfile, Conversation, Message } from '../../types';

export const api = {
    // Pets
    async getPets(): Promise<Pet[]> {
        try {
            const { data, error } = await supabase
                .from('pets')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching pets:', error);
                return [];
            }

            return data.map((pet: any) => ({
                ...pet,
                imageUrl: pet.image_url,
                isEmergency: pet.is_emergency,
                isSoon: pet.is_soon,
                // Owner info will be handled by UI fallbacks for now
                // to avoid join-related 400 errors
                ownerId: pet.owner_id
            }));
        } catch (error) {
            console.error('Error fetching pets:', error);
            return [];
        }
    },

    async getPet(id: string): Promise<Pet | null> {
        try {
            const { data, error } = await supabase
                .from('pets')
                .select('*')
                .eq('id', id)
                .single();

            if (error) {
                console.error('Error fetching pet details:', error);
                return null;
            }

            // Fetch owner info separately to avoid join-related 400 errors
            let ownerName = '';
            let ownerAvatar = null;
            if (data.owner_id) {
                try {
                    const { data: userData } = await supabase
                        .from('users')
                        .select('name, avatar_url')
                        .eq('id', data.owner_id)
                        .single();
                    if (userData) {
                        ownerName = userData.name;
                        ownerAvatar = userData.avatar_url;
                    }
                } catch (e) {
                    console.warn('Could not fetch owner info:', e);
                }
            }

            return {
                ...data,
                imageUrl: data.image_url,
                isEmergency: data.is_emergency,
                isSoon: data.is_soon,
                ownerId: data.owner_id,
                ownerName,
                ownerAvatar
            };
        } catch (error) {
            console.error('Error fetching pet:', error);
            return null;
        }
    },

    // User Profile
    async getUserProfile(userId: string): Promise<UserProfile> {
        const { data, error } = await supabase
            .from('users')
            .select('name, location, phone, address, email, avatar_url, is_verified')
            .eq('id', userId)
            .single();

        if (error) throw error;

        return {
            name: data.name,
            location: data.location,
            phone: data.phone,
            address: data.address,
            email: data.email,
            following: 0, // TODO: Implement following/followers
            followers: 0,
            avatarUrl: data.avatar_url,
            isVerified: data.is_verified,
        };
    },

    async createUser(name: string, email: string, phone: string, address: string, location: string): Promise<string> {
        const { data, error } = await supabase
            .from('users')
            .insert([{ name, email, phone, address, location }])
            .select('id')
            .single();

        if (error) throw error;
        return data.id;
    },

    async login(email: string, password: string): Promise<{ userId: string; userName: string }> {
        // For now, we'll do a simple lookup by email
        // In production, you should use Supabase Auth or proper password hashing
        const { data, error } = await supabase
            .from('users')
            .select('id, name, email')
            .eq('email', email)
            .single();

        if (error || !data) {
            throw new Error('ユーザーが見つかりません');
        }

        // TODO: Add proper password verification
        // For now, just return the user
        return {
            userId: data.id,
            userName: data.name
        };
    },

    // Favorites
    async getFavorites(userId: string): Promise<string[]> {
        const { data, error } = await supabase
            .from('favorites')
            .select('pet_id')
            .eq('user_id', userId);

        if (error) {
            console.error('Error fetching favorites:', error);
            return [];
        }

        return data.map((fav: any) => fav.pet_id);
    },

    async toggleFavorite(userId: string, petId: string): Promise<void> {
        const { data, error } = await supabase
            .from('favorites')
            .select('id')
            .eq('user_id', userId)
            .eq('pet_id', petId)
            .maybeSingle();

        if (data) {
            // Remove favorite
            await supabase.from('favorites').delete().eq('id', data.id);
        } else {
            // Add favorite
            await supabase.from('favorites').insert([{ user_id: userId, pet_id: petId }]);
        }
    },

    // Conversations (Messages)
    async getConversations(userId: string): Promise<Conversation[]> {
        // This is complex because we need to join with pets and get the last message.
        // Simplifying for now by fetching conversations and then fetching details.
        // In a real app, use a view or a more complex query.

        const { data: convs, error } = await supabase
            .from('conversations')
            .select(`
        id,
        pet_id,
        updated_at,
        status,
        pets!pet_id (name, image_url, owner_id)
      `)
            .eq('user_id', userId)
            .order('updated_at', { ascending: false });

        if (error) {
            console.error('Error fetching conversations:', error);
            return [];
        }

        const conversations: Conversation[] = [];

        for (const c of convs) {
            // Fetch last message
            const { data: msgs } = await supabase
                .from('messages')
                .select('text, created_at')
                .eq('conversation_id', c.id)
                .order('created_at', { ascending: false })
                .limit(1)
                .maybeSingle();

            const lastMsg = msgs ? msgs.text : 'New Application';
            const lastTime = msgs ? new Date(msgs.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';

            // Fetch owner name
            let ownerName = 'Unknown';
            if ((c.pets as any).owner_id) {
                const { data: owner } = await supabase
                    .from('users')
                    .select('name')
                    .eq('id', (c.pets as any).owner_id)
                    .single();
                if (owner) ownerName = owner.name;
            }

            conversations.push({
                petId: c.pet_id,
                petName: (c.pets as any).name,
                petImageUrl: (c.pets as any).image_url,
                lastMessage: lastMsg,
                lastTimestamp: lastTime,
                unreadCount: 0,
                status: (c as any).status
            });
        }

        return conversations;
    },

    async getMessages(userId: string, petId: string): Promise<Message[]> {
        const { data: conv } = await supabase
            .from('conversations')
            .select('id')
            .eq('user_id', userId)
            .eq('pet_id', petId)
            .maybeSingle();

        if (!conv) return [];

        const { data, error } = await supabase
            .from('messages')
            .select('*')
            .eq('conversation_id', conv.id)
            .order('created_at', { ascending: true });

        if (error) {
            console.error('Error fetching messages:', error);
            return [];
        }

        return data.map(m => ({
            id: m.id,
            text: m.text,
            sender: m.sender_role === 'user' ? 'user' : 'owner',
            timestamp: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }));
    },

    async sendMessage(userId: string, petId: string, text: string, senderRole: 'user' | 'owner' = 'user'): Promise<void> {
        // 1. Find or create conversation
        const { data: existing } = await supabase
            .from('conversations')
            .select('id')
            .eq('user_id', userId)
            .eq('pet_id', petId)
            .maybeSingle();

        let convId = existing?.id;

        if (!convId) {
            const { data: newConv, error: createError } = await supabase
                .from('conversations')
                .insert([{ user_id: userId, pet_id: petId }])
                .select()
                .single();

            if (createError) throw createError;
            convId = newConv.id;
        }

        // 2. Insert message
        const { error } = await supabase
            .from('messages')
            .insert([{
                conversation_id: convId,
                sender_role: senderRole,
                text: text
            }]);

        if (error) throw error;

        // 3. Update conversation timestamp
        await supabase
            .from('conversations')
            .update({ updated_at: new Date().toISOString() })
            .eq('id', convId);
    },

    async createApplication(userId: string, petId: string): Promise<void> {
        // 1. Create conversation if not exists
        const { data: existing } = await supabase
            .from('conversations')
            .select('id')
            .eq('user_id', userId)
            .eq('pet_id', petId)
            .maybeSingle();

        let convId = existing?.id;

        if (!convId) {
            const { data: newConv, error } = await supabase
                .from('conversations')
                .insert([{ user_id: userId, pet_id: petId, status: 'applying' }])
                .select()
                .single();

            if (error) throw error;
            convId = newConv.id;
        } else {
            // Update status if it already exists
            await supabase
                .from('conversations')
                .update({ status: 'applying' })
                .eq('id', convId);
        }

        // 2. Add initial message
        await supabase.from('messages').insert([
            { conversation_id: convId, sender_role: 'user', text: '里親申請を行いました。' },
            { conversation_id: convId, sender_role: 'owner', text: '里親申請を受け付けました。内容を確認させていただきます。' }
        ]);
    },

    async startConsultation(userId: string, petId: string): Promise<void> {
        // 1. Create conversation if not exists
        const { data: existing } = await supabase
            .from('conversations')
            .select('id')
            .eq('user_id', userId)
            .eq('pet_id', petId)
            .maybeSingle();

        if (!existing) {
            const { data: newConv, error } = await supabase
                .from('conversations')
                .insert([{ user_id: userId, pet_id: petId, status: 'consulting' }])
                .select()
                .single();

            if (error) throw error;

            // Add initial auto-reply from owner
            await supabase.from('messages').insert([
                { conversation_id: newConv.id, sender_role: 'owner', text: 'ご相談ありがとうございます！何かお手伝いできることはありますか？' }
            ]);
        }
    },

    async createPet(petData: Partial<Pet>, ownerId: string): Promise<void> {
        const { error } = await supabase
            .from('pets')
            .insert([{
                name: petData.name,
                type: petData.type,
                breed: petData.breed,
                age: petData.age,
                story: petData.story,
                image_url: petData.imageUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=1000',
                gender: petData.gender || 'オス',
                distance: petData.distance || '1.0 km先',
                is_emergency: petData.isEmergency || false,
                is_soon: petData.isSoon !== undefined ? petData.isSoon : true,
                owner_id: ownerId
            }]);

        if (error) throw error;
    },

    async uploadPetImage(file: File): Promise<string> {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('pet-images')
            .upload(filePath, file);

        if (uploadError) {
            throw uploadError;
        }

        const { data } = supabase.storage.from('pet-images').getPublicUrl(filePath);
        return data.publicUrl;
    },

    async updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<void> {
        console.log('Updating profile for user:', userId, updates);
        const { error, data } = await supabase
            .from('users')
            .update({
                name: updates.name,
                location: updates.location,
                phone: updates.phone,
                address: updates.address,
                email: updates.email,
                avatar_url: updates.avatarUrl
            })
            .eq('id', userId)
            .select();

        if (error) {
            console.error('Database update error:', error);
            throw error;
        }

        if (!data || data.length === 0) {
            console.warn('No rows updated. This might be due to RLS policies or invalid userId.');
        } else {
            console.log('Profile updated successfully in DB:', data[0]);
        }
    },

    async getAdoptionHistory(userId: string): Promise<Pet[]> {
        // Return pets that are adopted and related to this user (either as owner or adopter)
        // For now, let's just return a few mock pets as achievements
        const allPets = await this.getPets();
        return allPets.slice(0, 2).map(p => ({ ...p, status: 'adopted' }));
    }
};
