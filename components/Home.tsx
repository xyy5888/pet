
import React, { useState } from 'react';
import { Pet, UserProfile } from '../types';

interface Props {
  onPetClick: (pet: Pet) => void;
  onProfileClick: () => void;
  onFavoritesClick: () => void;
  onMessagesClick: () => void;
  onPostClick: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  pets: Pet[];
  userProfile: UserProfile | null;
}

const Home: React.FC<Props> = ({
  onPetClick,
  onProfileClick,
  onFavoritesClick,
  onMessagesClick,
  onPostClick,
  favorites,
  onToggleFavorite,
  pets,
  userProfile
}) => {
  const [activeCategory, setActiveCategory] = useState<'dog' | 'cat' | null>(null);

  const emergencyPets = pets.filter(p => p.isEmergency || p.isSoon);

  const nearbyPets = activeCategory
    ? pets.filter(p => p.type === activeCategory)
    : pets;

  const toggleCategory = (category: 'dog' | 'cat') => {
    setActiveCategory(prev => prev === category ? null : category);
  };

  const handleToggleFavorite = (e: React.MouseEvent, petId: string) => {
    e.stopPropagation();
    onToggleFavorite(petId);
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <header className="px-6 pt-12 pb-4 flex justify-between items-center sticky top-0 z-50 bg-background-light/95 backdrop-blur-sm">
        <div>
          <p className="text-sm text-gray-500 font-medium">おはよう、{userProfile?.name || 'ゲスト'}さん！ 🐾</p>
          <h1 className="text-xl font-bold text-gray-900 mt-0.5">新しい家族を見つけよう</h1>
        </div>
        <div
          onClick={onProfileClick}
          className="relative cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary p-0.5 transition-transform group-hover:scale-105 bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
            {userProfile?.avatarUrl ? (
              <img alt="User" className="w-full h-full rounded-full object-cover" src={userProfile.avatarUrl} />
            ) : (
              <span className="material-icons-round text-primary text-2xl">person</span>
            )}
          </div>
          <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
        </div>
      </header>

      {/* Search */}
      <section className="px-6 mb-6">
        <div className="relative flex items-center">
          <span className="absolute left-4 text-gray-400 material-icons-round">search</span>
          <input
            className="w-full pl-12 pr-12 py-3.5 bg-white border-none rounded-2xl shadow-soft text-sm focus:ring-2 focus:ring-primary/50 placeholder-gray-400"
            placeholder="犬種、年齢、名前で検索..."
            type="text"
          />
          <button className="absolute right-3 p-2 bg-primary text-white rounded-xl shadow-lg hover:bg-primary-dark">
            <span className="material-icons-round text-lg">tune</span>
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="mb-8">
        <div className="flex overflow-x-auto px-6 space-x-4 no-scrollbar">
          <button
            onClick={() => toggleCategory('dog')}
            className="flex flex-col items-center space-y-2 min-w-[72px] group"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-lg ${activeCategory === 'dog'
              ? 'bg-primary text-white'
              : 'bg-white border border-gray-100 text-gray-400 hover:text-primary'
              }`}>
              <span className="material-icons-round text-3xl">pets</span>
            </div>
            <span className={`text-xs font-bold ${activeCategory === 'dog' ? 'text-gray-900' : 'text-gray-500'}`}>いぬ</span>
          </button>

          <button
            onClick={() => toggleCategory('cat')}
            className="flex flex-col items-center space-y-2 min-w-[72px] group"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-sm ${activeCategory === 'cat'
              ? 'bg-primary text-white shadow-lg'
              : 'bg-white border border-gray-100 text-gray-400 hover:text-primary'
              }`}>
              <span className="material-icons-round text-3xl">cruelty_free</span>
            </div>
            <span className={`text-xs font-bold ${activeCategory === 'cat' ? 'text-gray-900' : 'text-gray-500'}`}>ねこ</span>
          </button>

          {activeCategory && (
            <button
              onClick={() => setActiveCategory(null)}
              className="flex flex-col items-center space-y-2 min-w-[72px] animate-in fade-in slide-in-from-left-2"
            >
              <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400 transition-all active:scale-95">
                <span className="material-icons-round text-3xl">close</span>
              </div>
              <span className="text-xs font-medium text-gray-400">解除</span>
            </button>
          )}
        </div>
      </section>

      {/* Grid */}
      <section className="px-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-900">近くのペット</h2>
        </div>

        {nearbyPets.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {nearbyPets.map((pet, idx) => {
              const isFavorited = favorites.includes(pet.id);
              return (
                <div
                  key={pet.id}
                  onClick={() => onPetClick(pet)}
                  className={`bg-white rounded-2xl p-3 shadow-soft hover:shadow-lg transition-all group cursor-pointer ${idx % 2 === 1 ? 'mt-6' : ''}`}
                >
                  <div className={`relative ${idx % 3 === 0 ? 'h-48' : 'h-40'} rounded-xl overflow-hidden mb-3`}>
                    <img src={pet.imageUrl} className="w-full h-full object-cover" alt={pet.name} />
                    <button
                      onClick={(e) => handleToggleFavorite(e, pet.id)}
                      className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all ${isFavorited ? 'bg-red-500 text-white shadow-lg scale-110' : 'bg-white/30 backdrop-blur-md text-white hover:bg-white hover:text-red-500'
                        }`}
                    >
                      <span className="material-icons-round text-sm">
                        {isFavorited ? 'favorite' : 'favorite_border'}
                      </span>
                    </button>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">{pet.name}</h3>
                  <div className="flex items-center text-xs text-gray-500 mt-1 mb-2">
                    <span className={`px-2 py-0.5 rounded-md font-medium mr-2 ${pet.gender === 'オス' ? 'bg-mint text-teal-700' : 'bg-purple-100 text-purple-700'}`}>
                      {pet.gender}
                    </span>
                    <span>{pet.age}</span>
                  </div>
                  <div className="flex items-center text-gray-400 text-xs">
                    <span className="material-icons-round text-sm mr-1 text-primary">location_on</span>
                    {pet.distance}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-gray-500 font-medium">該当するペットが見つかりませんでした</p>
          </div>
        )}
      </section>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 pb-safe pt-2 px-6 z-50 flex justify-between items-center shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.1)]">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-center gap-1 w-12 text-primary"
        >
          <span className="material-icons-round text-2xl">home</span>
          <span className="text-[10px] font-bold">ホーム</span>
        </button>
        <button onClick={onFavoritesClick} className="flex flex-col items-center gap-1 w-12 text-gray-400 hover:text-primary transition-colors">
          <span className="material-icons-round text-2xl">favorite</span>
          <span className="text-[10px] font-medium">お気に入り</span>
        </button>
        <div className="relative -top-6">
          <button
            onClick={onPostClick}
            className="w-14 h-14 bg-primary rounded-full shadow-primary text-white flex items-center justify-center hover:scale-105 transition-transform active:scale-95"
          >
            <span className="material-icons-round text-3xl">add</span>
          </button>
        </div>
        <button onClick={onMessagesClick} className="flex flex-col items-center gap-1 w-12 text-gray-400 hover:text-primary transition-colors">
          <span className="material-icons-round text-2xl">chat_bubble</span>
          <span className="text-[10px] font-medium">メッセージ</span>
        </button>
        <button onClick={onProfileClick} className="flex flex-col items-center gap-1 w-12 text-gray-400 hover:text-primary transition-colors">
          <span className="material-icons-round text-2xl">person</span>
          <span className="text-[10px] font-medium">マイページ</span>
        </button>
      </nav>
    </div>
  );
};

export default Home;
