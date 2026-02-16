
import React, { useState } from 'react';
import { Pet } from '../types';

interface Props {
  pet: Pet;
  onBack: () => void;
  onApply: () => void;
  onConsult: () => void;
  isFavorited: boolean;
  onToggleFavorite: () => void;
}

const PetDetails: React.FC<Props> = ({ pet, onBack, onApply, onConsult, isFavorited, onToggleFavorite }) => {
  const [showOwnerMenu, setShowOwnerMenu] = useState(false);

  return (
    <div className="relative min-h-screen bg-white">
      {/* Header Buttons */}
      <div className="absolute top-0 left-0 w-full z-50 pt-12 px-6 flex justify-between items-center">
        <button
          onClick={onBack}
          className="bg-black/20 backdrop-blur-md p-2 rounded-full text-white transition-colors hover:bg-black/30"
        >
          <span className="material-icons-round text-2xl">arrow_back</span>
        </button>
        <button
          onClick={onToggleFavorite}
          className={`backdrop-blur-md p-2 rounded-full shadow-lg transition-all ${isFavorited ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-400'
            }`}
        >
          <span className="material-icons-round text-2xl">
            {isFavorited ? 'favorite' : 'favorite_border'}
          </span>
        </button>
      </div>

      {/* Hero Image */}
      <div className="relative w-full h-[45vh]">
        <img src={pet.imageUrl} className="w-full h-full object-cover rounded-b-[3rem]" alt={pet.name} />
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          <div className="w-6 h-2 bg-primary rounded-full shadow-sm"></div>
          <div className="w-2 h-2 bg-white/60 rounded-full shadow-sm"></div>
          <div className="w-2 h-2 bg-white/60 rounded-full shadow-sm"></div>
        </div>
      </div>

      {/* Info Content */}
      <div className="px-6 pt-6 pb-32">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">{pet.name}</h1>
            <div className="flex items-center text-gray-500 mt-1 text-sm font-medium">
              <span className="material-icons-round text-primary text-base mr-1">location_on</span>
              東京都世田谷区 ({pet.distance})
            </div>
          </div>
          <div className="bg-primary/10 text-primary-dark px-3 py-1.5 rounded-lg text-sm font-bold flex flex-col items-center">
            <span className="text-lg leading-none">{pet.age.split(' ')[0]}</span>
            <span className="text-[10px] uppercase tracking-wider opacity-80">歳</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {['人懐っこい', 'おとなしい', pet.breed].map(tag => (
            <span key={tag} className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-600 border border-gray-200">
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-2 mb-8">
          {[
            { label: '性別', value: pet.gender, icon: pet.gender === 'オス' ? 'male' : 'female', color: pet.gender === 'オス' ? 'blue' : 'orange' },
            { label: '体重', value: pet.weight || '3.5 kg', icon: 'monitor_weight', color: 'blue' },
            { label: '健康状態', value: pet.health || '良好', icon: 'medical_services', color: 'green' }
          ].map(stat => (
            <div key={stat.label} className="flex-shrink-0 w-24 p-3 rounded-2xl bg-background-light border border-transparent flex flex-col items-center justify-center space-y-2">
              <div className={`w-8 h-8 rounded-full bg-${stat.color}-100 flex items-center justify-center text-${stat.color}-500`}>
                <span className="material-icons-round text-lg">{stat.icon}</span>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-400 font-medium">{stat.label}</p>
                <p className="text-sm font-bold text-gray-800">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Owner Info */}
        <div className="flex items-center justify-between mb-8 bg-background-light p-4 rounded-2xl">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm bg-primary/10 flex items-center justify-center">
              {pet.ownerAvatar ? (
                <img src={pet.ownerAvatar} className="w-full h-full object-cover" alt="Owner" />
              ) : (
                <span className="material-icons-round text-primary text-2xl">person</span>
              )}
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">{pet.ownerName || 'ねこの手シェルター'}</h3>
              <p className="text-xs text-gray-500">{pet.ownerId ? '投稿者' : '保護主'}</p>
            </div>
          </div>
          <button
            onClick={() => setShowOwnerMenu(true)}
            className="p-2 bg-white rounded-full shadow-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            <span className="material-icons-round">more_horiz</span>
          </button>
        </div>

        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900 mb-3">ストーリー</h2>
          <p className="text-gray-600 leading-relaxed text-sm">
            {pet.story || `${pet.name}は、とても穏やかで甘えん坊な性格です。日向ぼっこが大好きで、窓際でお昼寝をするのが日課です。`}
            <br /><br />
            大切に育ててくださる新しい家族を待っています。お気軽にご相談ください。
          </p>
        </div>
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 bg-white/90 backdrop-blur-lg border-t border-gray-100 z-50">
        <div className="flex items-center space-x-4">
          <button
            onClick={onConsult}
            className="flex-shrink-0 px-4 h-14 flex flex-col items-center justify-center bg-gray-100 rounded-2xl text-gray-600 hover:bg-gray-200 transition-colors"
          >
            <span className="material-icons-round text-2xl">chat_bubble_outline</span>
            <span className="text-[10px] font-bold">相談する</span>
          </button>
          <button
            onClick={onApply}
            className="flex-grow h-14 bg-primary hover:bg-primary-dark rounded-2xl text-white font-bold text-lg shadow-primary flex items-center justify-center space-x-2 transition-all active:scale-95"
          >
            <span>里親に応募する</span>
            <span className="material-icons-round text-xl">pets</span>
          </button>
        </div>
      </div>

      {/* Owner Menu Action Sheet */}
      {showOwnerMenu && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setShowOwnerMenu(false)}
          ></div>
          <div className="relative w-full max-w-md bg-white rounded-t-[2.5rem] p-6 pb-12 animate-in slide-in-from-bottom duration-300 shadow-2xl">
            <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>
            <h3 className="text-center font-bold text-gray-900 mb-6">保護主メニュー</h3>
            <div className="space-y-2">
              <button
                onClick={() => setShowOwnerMenu(false)}
                className="w-full py-4 px-6 flex items-center gap-4 hover:bg-gray-50 rounded-2xl transition-colors text-gray-700 font-bold"
              >
                <span className="material-icons-round text-primary">account_circle</span>
                <span>保護主のプロフィールを見る</span>
              </button>
              <button
                onClick={() => setShowOwnerMenu(false)}
                className="w-full py-4 px-6 flex items-center gap-4 hover:bg-gray-50 rounded-2xl transition-colors text-gray-700 font-bold"
              >
                <span className="material-icons-round text-primary">share</span>
                <span>この投稿をシェアする</span>
              </button>
              <button
                onClick={() => {
                  alert('通報を受け付けました。');
                  setShowOwnerMenu(false);
                }}
                className="w-full py-4 px-6 flex items-center gap-4 hover:bg-red-50 rounded-2xl transition-colors text-red-500 font-bold"
              >
                <span className="material-icons-round">report_problem</span>
                <span>不適切な投稿として報告する</span>
              </button>
            </div>
            <button
              onClick={() => setShowOwnerMenu(false)}
              className="w-full mt-4 py-4 text-gray-400 font-bold hover:text-gray-600 transition-colors"
            >
              キャンセル
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PetDetails;
