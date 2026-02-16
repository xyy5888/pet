
import React, { useEffect, useState } from 'react';
import { Pet } from '../types';
import { api } from '../src/services/api';

interface Props {
    onBack: () => void;
    onPetClick: (pet: Pet) => void;
    currentUserId: string | null;
}

const AdoptionHistory: React.FC<Props> = ({ onBack, onPetClick, currentUserId }) => {
    const [history, setHistory] = useState<Pet[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadHistory = async () => {
            if (currentUserId) {
                const data = await api.getAdoptionHistory(currentUserId);
                setHistory(data);
            }
            setIsLoading(false);
        };
        loadHistory();
    }, [currentUserId]);

    return (
        <div className="h-screen bg-gray-50 flex flex-col">
            <header className="pt-12 pb-4 px-6 flex items-center gap-4 bg-white border-b border-gray-100 sticky top-0 z-10">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
                    <span className="material-icons-round text-gray-900">arrow_back</span>
                </button>
                <h1 className="text-xl font-bold text-gray-900">過去の里親実績</h1>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-6">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-full space-y-4">
                        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                        <p className="text-sm text-gray-400">実績を読み込み中...</p>
                    </div>
                ) : history.length > 0 ? (
                    <div className="space-y-4">
                        {history.map((pet) => (
                            <div
                                key={pet.id}
                                onClick={() => onPetClick(pet)}
                                className="bg-white p-4 rounded-3xl shadow-soft border border-gray-50 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer active:scale-[0.98]"
                            >
                                <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-sm">
                                    <img src={pet.imageUrl} className="w-full h-full object-cover" alt={pet.name} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-bold text-gray-900 text-lg">{pet.name}</h3>
                                        <span className="px-2 py-1 bg-green-50 text-green-500 text-[10px] font-bold rounded-lg uppercase tracking-wider">
                                            ADOPTED
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1">{pet.breed} • {pet.age}</p>
                                    <div className="flex items-center gap-1 mt-2">
                                        <span className="material-icons-round text-primary text-sm">event_available</span>
                                        <span className="text-[10px] text-gray-500 font-medium">譲渡完了: 2024年1月</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center px-12">
                        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                            <span className="material-icons-round text-gray-300 text-5xl">history_edu</span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">まだ実績がありません</h3>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            里親としての実績や、保護したペットの譲渡が完了するとこちらに表示されます。
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdoptionHistory;
