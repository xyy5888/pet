import React, { useState, useEffect } from 'react';
import { Page, Pet, Conversation, UserProfile } from './types';
import Onboarding from './components/Onboarding';
import Home from './components/Home';
import PetDetails from './components/PetDetails';
import MyPage from './components/MyPage';
import ApplicationForm from './components/ApplicationForm';
import ChatView from './components/ChatView';
import PostPet from './components/PostPet';
import Signup from './components/Signup';
import Login from './components/Login';
import AccountSettings from './components/AccountSettings';
import AdoptionHistory from './components/AdoptionHistory';
import { api } from './src/services/api';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('onboarding');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null); // Start with no user (guest mode)

  useEffect(() => {
    const loadData = async () => {
      const fetchedPets = await api.getPets();
      setPets(fetchedPets);

      // Only load user data if there's a current user
      if (currentUserId) {
        const [fetchedProfile, fetchedFavorites, fetchedConversations] = await Promise.all([
          api.getUserProfile(currentUserId),
          api.getFavorites(currentUserId),
          api.getConversations(currentUserId)
        ]);
        setUserProfile(fetchedProfile);
        setFavorites(fetchedFavorites);
        setConversations(fetchedConversations);
      } else {
        // Guest mode - set empty profile
        setUserProfile({
          name: 'ゲスト',
          location: '未設定',
          following: 0,
          followers: 0,
          avatarUrl: null,
          isVerified: false
        });
        setFavorites([]);
        setConversations([]);
      }
    };
    loadData();
  }, [currentUserId]); // Re-load when user changes

  const navigateToHome = () => setCurrentPage('home');
  const navigateToMyPage = () => {
    if (!currentUserId) {
      alert('マイページを見るにはログインしてください。');
      setCurrentPage('login');
      return;
    }
    setCurrentPage('mypage');
  };
  const navigateToDetails = async (pet: Pet) => {
    // Show partial data immediately
    setSelectedPet(pet);
    setCurrentPage('details');
    // Fetch full data in background/then update
    const fullPet = await api.getPet(pet.id);
    if (fullPet) {
      setSelectedPet(fullPet);
    }
  };
  const navigateToForm = () => {
    if (!currentUserId) {
      alert('申請するにはログインしてください。');
      setCurrentPage('login');
      return;
    }
    setCurrentPage('form');
  };
  const navigateToPost = () => setCurrentPage('post');
  const navigateToChat = async (petId?: string) => {
    if (!currentUserId) {
      alert('相談するにはログインしてください。');
      setCurrentPage('login');
      return;
    }

    const targetPetId = petId || selectedPet?.id;
    if (targetPetId) {
      const pet = pets.find(p => p.id === targetPetId);
      if (pet) {
        setSelectedPet(pet);
        // Start consultation in background to ensure it exists in DB
        try {
          await api.startConsultation(currentUserId, targetPetId);
          // Refresh conversations list
          const fetchedConversations = await api.getConversations(currentUserId);
          setConversations(fetchedConversations);
        } catch (error) {
          console.error('Error starting consultation:', error);
        }
      }
    }
    setCurrentPage('chat');
  };
  const navigateToFavorites = () => {
    if (!currentUserId) {
      alert('お気に入りを見るにはログインしてください。');
      setCurrentPage('login');
      return;
    }
    setCurrentPage('favorites');
  };
  const navigateToMessages = () => {
    if (!currentUserId) {
      alert('メッセージを見るにはログインしてください。');
      setCurrentPage('login');
      return;
    }
    setCurrentPage('messages');
  };

  const navigateToSettings = () => setCurrentPage('settings');
  const navigateToHistory = () => setCurrentPage('history');

  const handleGuestStart = () => {
    // Keep currentUserId as null for guest mode
    setCurrentPage('home');
  };

  const toggleFavorite = async (petId: string) => {
    if (!currentUserId) {
      alert('お気に入りに追加するにはログインしてください。');
      setCurrentPage('login');
      return;
    }
    // Optimistic update
    setFavorites(prev =>
      prev.includes(petId)
        ? prev.filter(id => id !== petId)
        : [...prev, petId]
    );
    await api.toggleFavorite(currentUserId, petId);
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    setUserProfile(null);
    setFavorites([]);
    setConversations([]);
    setCurrentPage('onboarding');
  };

  const handleApplicationConfirm = async () => {
    if (!currentUserId) {
      alert('申請するにはログインしてください。');
      setCurrentPage('login');
      return;
    }
    if (selectedPet) {
      await api.createApplication(currentUserId, selectedPet.id);
      // Refresh conversations
      const updatedConvs = await api.getConversations(currentUserId);
      setConversations(updatedConvs);
    }
  };

  const handleApplicationSubmit = () => {
    setCurrentPage('home');
  };

  const handleSignup = async (userId: string, userName: string) => {
    // Update current user
    setCurrentUserId(userId);
    // Fetch and set the new user's profile
    const profile = await api.getUserProfile(userId);
    setUserProfile(profile);
    // Navigate to home
    setCurrentPage('home');
  };

  const handleLogin = async (userId: string, userName: string) => {
    // Update current user
    setCurrentUserId(userId);
    // Fetch and set the user's profile
    const profile = await api.getUserProfile(userId);
    setUserProfile(profile);
    // Navigate to home
    setCurrentPage('home');
  };

  const handlePostSubmit = async () => {
    // Refresh pets list
    const fetchedPets = await api.getPets();
    setPets(fetchedPets);
    // Navigate home
    setCurrentPage('home');
  };

  const handleProfileUpdate = async (updates: Partial<UserProfile>) => {
    if (currentUserId) {
      await api.updateUserProfile(currentUserId, updates);
      // Refresh local profile
      const refreshed = await api.getUserProfile(currentUserId);
      setUserProfile(refreshed);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'onboarding':
        return <Onboarding onStart={handleGuestStart} onLogin={() => setCurrentPage('login')} />;
      case 'home':
        return (
          <Home
            onPetClick={navigateToDetails}
            onProfileClick={navigateToMyPage}
            onFavoritesClick={navigateToFavorites}
            onMessagesClick={navigateToMessages}
            onPostClick={navigateToPost}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            pets={pets}
            userProfile={userProfile}
          />
        );
      case 'details':
        return selectedPet ? (
          <PetDetails
            pet={selectedPet}
            onBack={navigateToHome}
            onApply={navigateToForm}
            onConsult={() => navigateToChat()}
            isFavorited={favorites.includes(selectedPet.id)}
            onToggleFavorite={() => toggleFavorite(selectedPet.id)}
          />
        ) : <Home onPetClick={navigateToDetails} onProfileClick={navigateToMyPage} onFavoritesClick={navigateToFavorites} onMessagesClick={navigateToMessages} onPostClick={navigateToPost} favorites={favorites} onToggleFavorite={toggleFavorite} pets={pets} userProfile={userProfile} />;
      case 'mypage':
        return (
          <MyPage
            onBack={navigateToHome}
            onHomeClick={navigateToHome}
            onPostClick={navigateToPost}
            onSettingsClick={navigateToSettings}
            onHistoryClick={navigateToHistory}
            onMessagesClick={navigateToMessages}
            onFavoritesClick={navigateToFavorites}
            userProfile={userProfile}
            favoritesCount={favorites.length}
            conversationsCount={conversations.length}
          />
        );
      case 'settings':
        return <AccountSettings userProfile={userProfile} onBack={navigateToMyPage} onSave={handleProfileUpdate} onLogout={handleLogout} />;
      case 'history':
        return <AdoptionHistory onBack={navigateToMyPage} onPetClick={navigateToDetails} currentUserId={currentUserId} />;
      case 'post':
        return <PostPet onBack={navigateToHome} onSubmit={handlePostSubmit} currentUserId={currentUserId} />;
      case 'favorites':
        const favoritedPets = pets.filter(p => favorites.includes(p.id));
        return (
          <div className="h-screen bg-white flex flex-col">
            <header className="pt-12 pb-4 px-6 flex items-center gap-4 border-b border-gray-100 sticky top-0 bg-white z-10">
              <button onClick={navigateToHome} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
                <span className="material-icons-round">arrow_back</span>
              </button>
              <h1 className="text-xl font-bold text-gray-900">お気に入り</h1>
            </header>
            <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
              {favoritedPets.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                  {favoritedPets.map((pet) => (
                    <div
                      key={pet.id}
                      onClick={() => navigateToDetails(pet)}
                      className="bg-white rounded-2xl p-3 shadow-soft border border-gray-50 cursor-pointer"
                    >
                      <div className="relative h-40 rounded-xl overflow-hidden mb-3">
                        <img src={pet.imageUrl} className="w-full h-full object-cover" alt={pet.name} />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(pet.id);
                          }}
                          className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center bg-red-500 text-white shadow-lg"
                        >
                          <span className="material-icons-round text-sm">favorite</span>
                        </button>
                      </div>
                      <h3 className="font-bold text-gray-900 text-base">{pet.name}</h3>
                      <p className="text-xs text-gray-400 mt-1">{pet.breed} • {pet.age}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-400">
                  <span className="material-icons-round text-6xl mb-4">favorite_border</span>
                  <p className="font-medium">お気に入りのペットはまだいません。</p>
                  <button
                    onClick={navigateToHome}
                    className="mt-6 text-primary font-bold text-sm underline"
                  >
                    ペットを探しにいく
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      case 'messages':
        return (
          <div className="h-screen bg-white flex flex-col">
            <header className="pt-12 pb-4 px-6 flex items-center gap-4 border-b border-gray-100 bg-white sticky top-0 z-10">
              <button onClick={navigateToHome} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
                <span className="material-icons-round text-gray-700">arrow_back</span>
              </button>
              <h1 className="text-xl font-bold text-gray-900">メッセージ</h1>
            </header>
            <div className="flex-1 overflow-y-auto no-scrollbar">
              {conversations.length > 0 ? (
                <div className="divide-y divide-gray-50">
                  {conversations.map((conv) => (
                    <div
                      key={conv.petId}
                      onClick={() => {
                        setConversations(prev => prev.map(c => c.petId === conv.petId ? { ...c, unreadCount: 0 } : c));
                        navigateToChat(conv.petId);
                      }}
                      className="px-6 py-5 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer active:bg-gray-100"
                    >
                      <div className="relative">
                        <img src={conv.petImageUrl} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" alt={conv.petName} />
                        {conv.unreadCount > 0 && (
                          <div className="absolute top-0 right-0 w-4 h-4 bg-red-500 border-2 border-white rounded-full flex items-center justify-center">
                            <span className="text-[8px] text-white font-bold">{conv.unreadCount}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-1">
                          <h3 className="font-bold text-gray-900 truncate">{conv.petName}</h3>
                          <span className="text-[10px] text-gray-400 font-medium">{conv.lastTimestamp}</span>
                        </div>
                        <p className={`text-xs truncate ${conv.unreadCount > 0 ? 'text-gray-900 font-bold' : 'text-gray-500'}`}>
                          {conv.lastMessage}
                        </p>
                      </div>
                      <span className="material-icons-round text-gray-300 text-lg">chevron_right</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center text-gray-400">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                    <span className="material-icons-round text-5xl">chat_bubble_outline</span>
                  </div>
                  <p className="font-medium">新しいメッセージはありません。</p>
                  <p className="text-sm mt-2">気になるペットがいたら<br />相談してみましょう。</p>
                </div>
              )}
            </div>
          </div>
        );
      case 'form':
        return selectedPet ? (
          <ApplicationForm
            pet={selectedPet}
            onBack={() => setCurrentPage('details')}
            onSubmit={handleApplicationSubmit}
            onConfirm={handleApplicationConfirm}
            onViewMessages={() => setCurrentPage('messages')}
            userProfile={userProfile}
          />
        ) : null;
      case 'chat':
        return selectedPet ? (
          <ChatView
            pet={selectedPet}
            userId={currentUserId}
            status={conversations.find(c => c.petId === selectedPet.id)?.status}
            onBack={() => {
              if (conversations.some(c => c.petId === selectedPet.id)) {
                setCurrentPage('messages');
              } else {
                setCurrentPage('details');
              }
            }} />
        ) : <Home onPetClick={navigateToDetails} onProfileClick={navigateToMyPage} onFavoritesClick={navigateToFavorites} onMessagesClick={navigateToMessages} onPostClick={navigateToPost} favorites={favorites} onToggleFavorite={toggleFavorite} pets={pets} userProfile={userProfile} />;
      case 'signup':
        return <Signup onBack={() => setCurrentPage('login')} onSubmit={handleSignup} onLogin={() => setCurrentPage('login')} />;
      case 'login':
        return <Login onBack={() => setCurrentPage('onboarding')} onLogin={handleLogin} onSignup={() => setCurrentPage('signup')} />;
      default:
        return <Onboarding onStart={navigateToHome} onLogin={() => setCurrentPage('signup')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark max-w-md mx-auto relative overflow-x-hidden shadow-2xl">
      {renderPage()}
    </div>
  );
};

export default App;
