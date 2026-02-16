
import React, { useState } from 'react';
import { api } from '../src/services/api';

interface Props {
  onBack: () => void;
  onSubmit: () => void;
  currentUserId: string | null;
}

const PostPet: React.FC<Props> = ({ onBack, onSubmit, currentUserId }) => {
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState<'dog' | 'cat'>('dog');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [story, setStory] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!petName || !breed || !age) {
      alert('必須項目を入力してください。');
      return;
    }

    setIsSubmitting(true);
    try {
      let imageUrl = '';
      if (imageFile) {
        imageUrl = await api.uploadPetImage(imageFile);
      }

      if (!currentUserId) throw new Error('ログインが必要です');

      await api.createPet({
        name: petName,
        type: petType,
        breed,
        age,
        story,
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=1000', // Use uploaded or default
        id: '', // Placeholder
        distance: '',
        gender: 'オス'
      }, currentUserId);
      alert('里親募集の投稿が完了しました！');
      onSubmit();
    } catch (error) {
      console.error('Error creating pet:', error);
      alert('投稿に失敗しました。');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="pt-12 pb-4 px-6 sticky top-0 z-20 flex items-center justify-between border-b border-gray-100 bg-white">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors">
          <span className="material-icons-round text-2xl text-gray-700">close</span>
        </button>
        <h1 className="text-lg font-bold text-gray-900">里親募集を投稿</h1>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-6 pb-32">
        <form onSubmit={handleSubmit} className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          {/* Image Placeholder */}
          {/* Image Upload */}
          <div
            onClick={() => document.getElementById('pet-image-input')?.click()}
            className="w-full aspect-video bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 group hover:bg-gray-100 transition-colors cursor-pointer relative overflow-hidden"
          >
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <>
                <span className="material-icons-round text-4xl mb-2">add_a_photo</span>
                <p className="text-sm font-bold">写真をアップロード</p>
                <p className="text-[10px] mt-1">推奨: 横長の写真</p>
              </>
            )}
            <input
              type="file"
              id="pet-image-input"
              accept="image/*"
              className="hidden"
              onChange={handleImageSelect}
            />
          </div>

          <div className="space-y-3">
            <label className="block text-base font-bold text-gray-900">ペットの種類</label>
            <div className="flex gap-4">
              {[
                { type: 'dog', label: 'いぬ', icon: 'pets' },
                { type: 'cat', label: 'ねこ', icon: 'cruelty_free' }
              ].map(item => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => setPetType(item.type as 'dog' | 'cat')}
                  className={`flex-1 border-2 rounded-2xl p-4 flex items-center justify-center gap-2 font-bold transition-all ${petType === item.type
                    ? 'border-primary bg-yellow-50 text-primary-dark'
                    : 'border-gray-100 text-gray-400'
                    }`}
                >
                  <span className="material-icons-round">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-base font-bold text-gray-900">なまえ</label>
            <input
              type="text"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              className="w-full bg-gray-50 border-gray-100 rounded-xl py-4 px-4 text-gray-900 focus:ring-primary placeholder-gray-400 font-medium"
              placeholder="ペットの名前を入力"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="block text-base font-bold text-gray-900">種類 / 犬種など</label>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                className="w-full bg-gray-50 border-gray-100 rounded-xl py-4 px-4 text-gray-900 focus:ring-primary placeholder-gray-400 font-medium"
                placeholder="例: チワワ, 雑種"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-base font-bold text-gray-900">年齢</label>
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full bg-gray-50 border-gray-100 rounded-xl py-4 px-4 text-gray-900 focus:ring-primary placeholder-gray-400 font-medium"
                placeholder="例: 2歳, 5ヶ月"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-base font-bold text-gray-900">ストーリー / 紹介文</label>
            <textarea
              rows={4}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              className="w-full bg-gray-50 border-gray-100 rounded-2xl py-4 px-4 text-gray-900 focus:ring-primary placeholder-gray-400 font-medium resize-none"
              placeholder="性格や、保護に至った経緯などを詳しく教えてください。"
            />
          </div>

          <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100">
            <p className="text-xs text-primary-dark leading-relaxed font-medium">
              ※ 里親募集を投稿するには、本人確認が完了している必要があります。投稿内容は運営の審査を経て公開されます。
            </p>
          </div>
        </form>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 bg-white/95 backdrop-blur-md border-t border-gray-100 z-50">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`w-full h-14 bg-primary hover:bg-primary-dark rounded-2xl text-white font-bold text-lg flex items-center justify-center space-x-2 shadow-primary transition-all active:scale-95 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isSubmitting ? (
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
              <span>里親募集を公開する</span>
              <span className="material-icons-round text-xl">publish</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PostPet;
