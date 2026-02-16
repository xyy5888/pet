
export type Page = 'onboarding' | 'home' | 'details' | 'mypage' | 'form' | 'chat' | 'favorites' | 'messages' | 'post' | 'signup' | 'login' | 'settings' | 'history';

export interface Pet {
  id: string;
  name: string;
  type: 'dog' | 'cat';
  breed: string;
  age: string;
  distance: string;
  imageUrl: string;
  gender: 'オス' | 'メス';
  isEmergency?: boolean;
  isSoon?: boolean;
  weight?: string;
  health?: string;
  story?: string;
  ownerId?: string;
  ownerName?: string;
  ownerAvatar?: string | null;
  status?: 'available' | 'adopted' | 'pending';
}

export interface UserProfile {
  name: string;
  location: string;
  phone?: string;
  address?: string;
  email?: string;
  following: number;
  followers: number;
  avatarUrl: string | null;
  isVerified: boolean;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'owner';
  timestamp: string;
}

export interface Conversation {
  petId: string;
  petName: string;
  petImageUrl: string;
  lastMessage: string;
  lastTimestamp: string;
  unreadCount: number;
  status: 'consulting' | 'applying' | 'approved' | 'rejected';
}
