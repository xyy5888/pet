
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { api } from '../src/services/api';

interface Props {
    userProfile: UserProfile | null;
    onBack: () => void;
    onSave: (updates: Partial<UserProfile>) => Promise<void>;
    onLogout: () => void;
}

const AccountSettings: React.FC<Props> = ({ userProfile, onBack, onSave, onLogout }) => {
    const [name, setName] = useState(userProfile?.name || '');
    const [location, setLocation] = useState(userProfile?.location || '');
    const [phone, setPhone] = useState(userProfile?.phone || '');
    const [address, setAddress] = useState(userProfile?.address || '');
    const [email, setEmail] = useState(userProfile?.email || '');
    const [isSaving, setIsSaving] = useState(false);
    const [avatarUrl, setAvatarUrl] = useState(userProfile?.avatarUrl || '');
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        try {
            const url = await api.uploadPetImage(file);
            console.log('Avatar uploaded successfully:', url);
            setAvatarUrl(url);
        } catch (error) {
            console.error('Upload error:', error);
            alert('画像のアップロードに失敗しました。');
        } finally {
            setIsUploading(false);
        }
    };

    const handleSave = async () => {
        if (!name.trim()) {
            alert('名前を入力してください。');
            return;
        }
        setIsSaving(true);
        try {
            await onSave({
                name,
                location,
                phone,
                address,
                email,
                avatarUrl
            });
            alert('プロフィールを更新しました。');
            onBack();
        } catch (error) {
            console.error('Update error:', error);
            alert('更新に失敗しました。');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="h-screen bg-white flex flex-col">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between border-b border-gray-100 sticky top-0 bg-white z-10">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
                        <span className="material-icons-round text-gray-900">arrow_back</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">アカウント設定</h1>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className={`px-4 py-2 rounded-full font-bold text-sm transition-all ${isSaving ? 'bg-gray-100 text-gray-400' : 'bg-primary text-white shadow-soft active:scale-95'
                        }`}
                >
                    {isSaving ? '保存中...' : '保存'}
                </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-8">
                <div className="flex flex-col items-center mb-8">
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                    <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
                        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg bg-primary/10 flex items-center justify-center relative">
                            {avatarUrl ? (
                                <img src={avatarUrl} alt="Avatar" className={`w-full h-full object-cover ${isUploading ? 'opacity-50' : ''}`} />
                            ) : (
                                <span className={`material-icons-round text-primary text-5xl ${isUploading ? 'opacity-50' : ''}`}>person</span>
                            )}
                            {isUploading && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                </div>
                            )}
                        </div>
                        <div className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white hover:scale-110 transition-transform">
                            <span className="material-icons-round text-sm">camera_alt</span>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 mt-3">タップして写真を変更</p>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1">名前</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary/30 outline-none transition-all text-gray-700 font-medium"
                            placeholder="お名前を入力"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1">居住地</label>
                        <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full px-4 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary/30 outline-none transition-all text-gray-700 font-medium"
                            placeholder="例：東京都世田谷区"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1">電話番号</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full px-4 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary/30 outline-none transition-all text-gray-700 font-medium"
                            placeholder="090-1234-5678"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1">詳細住所</label>
                        <textarea
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full px-4 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary/30 outline-none transition-all text-gray-700 font-medium min-h-[100px]"
                            placeholder="市区町村、番地、マンション名など"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1">メールアドレス</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary/30 outline-none transition-all text-gray-700 font-medium"
                            placeholder="example@mail.com"
                        />
                    </div>
                </div>

                <div className="mt-12 mb-8">
                    <button
                        onClick={onLogout}
                        className="w-full py-4 rounded-2xl border-2 border-red-50 text-red-400 font-bold hover:bg-red-50 transition-colors"
                    >
                        ログアウト
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AccountSettings;
