import React from 'react';
import { UserProfile } from '../types';

interface Props {
  onBack: () => void;
  onHomeClick: () => void;
  onPostClick: () => void;
  onSettingsClick: () => void;
  onHistoryClick: () => void;
  onMessagesClick: () => void;
  onFavoritesClick: () => void;
  userProfile: UserProfile | null;
  favoritesCount?: number;
  conversationsCount?: number;
}

const MyPage: React.FC<Props> = ({ onBack, onHomeClick, onPostClick, onSettingsClick, onHistoryClick, onMessagesClick, onFavoritesClick, userProfile, favoritesCount = 0, conversationsCount = 0 }) => {

  const handleMenuClick = (title: string) => {
    switch (title) {
      case '申請中のペット':
        onMessagesClick();
        break;
      case 'お気に入りのペット':
        onFavoritesClick();
        break;
      case '過去の里親実績':
        onHistoryClick();
        break;
      case '設定':
        onSettingsClick();
        break;
    }
  };

  return (
    <div className="pb-24 bg-white min-h-screen">
      <div className="pt-12 px-6 pb-4 flex justify-between items-center sticky top-0 z-10 bg-white/80 backdrop-blur-md">
        <h1 className="text-xl font-bold text-gray-800">マイページ</h1>
        <button className="p-2 rounded-full hover:bg-gray-100">
          <span className="material-icons-round text-gray-400">notifications</span>
        </button>
      </div>

      <div className="px-6">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl p-6 shadow-soft mb-8 flex flex-col items-center relative overflow-hidden border border-gray-50">
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-primary/20 to-transparent"></div>
          <div className="relative z-10 mt-4 mb-3">
            <div className="w-24 h-24 rounded-full p-1 bg-white shadow-md flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/40">
              {userProfile?.avatarUrl ? (
                <img src={userProfile.avatarUrl} className="w-full h-full rounded-full object-cover" alt="Avatar" />
              ) : (
                <span className="material-icons-round text-primary text-5xl">person</span>
              )}
            </div>
            <div className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-1.5 border-[3px] border-white shadow-sm flex items-center justify-center">
              <span className="material-icons-round text-xs">check</span>
            </div>
          </div>
          <h2 className="text-xl font-bold text-gray-800">{userProfile?.name || "Guest"}</h2>
          <div className="flex items-center text-sm text-gray-400 mb-4">
            <span className="material-icons-round text-primary text-lg mr-1">location_on</span>
            <span>{userProfile?.location || "Unknown"}</span>
            <span className="mx-2 text-gray-200">|</span>
            <span className="text-green-500 font-medium flex items-center gap-1">
              <span className="material-icons-round text-sm">verified_user</span>
              本人確認済み
            </span>
          </div>
          <div className="flex w-full justify-center gap-8 border-t border-gray-100 pt-4 mt-2">
            <div className="flex flex-col items-center">
              <span className="text-lg font-bold text-gray-800">{userProfile?.following || 0}</span>
              <span className="text-xs text-gray-400">フォロー中</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-lg font-bold text-gray-800">{userProfile?.followers || 0}</span>
              <span className="text-xs text-gray-400">フォロワー</span>
            </div>
          </div>
        </div>

        {/* Menu */}
        <h3 className="text-sm font-bold text-gray-400 mb-4 px-2">メニュー</h3>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { title: '申請中のペット', sub: `${conversationsCount}件進行中`, icon: 'content_paste_search', color: 'orange' },
            { title: 'お気に入りのペット', sub: `${favoritesCount}匹`, icon: 'favorite', color: 'pink' },
            { title: '過去の里親実績', sub: '履歴を見る', icon: 'history_edu', color: 'blue' },
            { title: '設定', sub: 'アカウント編集', icon: 'settings', color: 'gray' }
          ].map(item => (
            <button
              key={item.title}
              onClick={() => handleMenuClick(item.title)}
              className="bg-white p-4 rounded-3xl shadow-soft hover:shadow-md border border-gray-50 flex flex-col items-center justify-center aspect-square transition-all active:scale-95 group"
            >
              <div className={`w-12 h-12 rounded-full bg-${item.color}-100 text-${item.color}-500 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <span className="material-icons-round text-2xl">{item.icon}</span>
              </div>
              <span className="text-sm font-bold text-gray-700">{item.title}</span>
              <span className={`text-xs mt-1 ${item.color === 'orange' ? 'text-orange-500 font-medium' : 'text-gray-400'}`}>
                {item.sub}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 pb-safe pt-2 px-6 z-50 flex justify-between items-center shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.1)]">
        <button onClick={onHomeClick} className="flex flex-col items-center gap-1 w-12 text-gray-400">
          <span className="material-icons-round text-2xl">home</span>
          <span className="text-[10px] font-medium">ホーム</span>
        </button>
        <button onClick={onHomeClick} className="flex flex-col items-center gap-1 w-12 text-gray-400">
          <span className="material-icons-round text-2xl">search</span>
          <span className="text-[10px] font-medium">さがす</span>
        </button>
        <div className="relative -top-6">
          <button
            onClick={onPostClick}
            className="w-14 h-14 bg-primary rounded-full shadow-primary text-white flex items-center justify-center hover:scale-105 transition-transform active:scale-95"
          >
            <span className="material-icons-round text-3xl">add</span>
          </button>
        </div>
        <button onClick={onMessagesClick} className="flex flex-col items-center gap-1 w-12 text-gray-400">
          <span className="material-icons-round text-2xl">chat_bubble_outline</span>
          <span className="text-[10px] font-medium">メッセージ</span>
        </button>
        <button className="flex flex-col items-center gap-1 w-12 text-primary">
          <span className="material-icons-round text-2xl">person</span>
          <span className="text-[10px] font-bold">マイページ</span>
        </button>
      </nav>
    </div>
  );
};

export default MyPage;
