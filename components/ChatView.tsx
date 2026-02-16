
import React, { useState, useEffect, useRef } from 'react';
import { Pet, Message } from '../types';
import { api } from '../src/services/api';

interface Props {
  pet: Pet;
  userId: string | null;
  status?: 'consulting' | 'applying' | 'approved' | 'rejected';
  onBack: () => void;
}

const ChatView: React.FC<Props> = ({ pet, userId, status = 'consulting', onBack }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const getStatusText = (s: string) => {
    switch (s) {
      case 'applying': return '里親申請中';
      case 'approved': return '里親決定';
      case 'rejected': return '見送り';
      default: return '相談中';
    }
  };

  useEffect(() => {
    const fetchMessages = async () => {
      if (!userId || !pet.id) return;
      try {
        const data = await api.getMessages(userId, pet.id);
        setMessages(data);
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    fetchMessages();
    // In a real app, you would set up a Supabase Realtime subscription here
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [pet.id, userId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !userId) return;

    const text = inputValue;
    setInputValue('');

    try {
      await api.sendMessage(userId, pet.id, text);
      // Refresh messages
      const updated = await api.getMessages(userId, pet.id);
      setMessages(updated);
    } catch (error) {
      console.error('Error sending message:', error);
      alert('メッセージの送信に失敗しました。');
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="pt-12 pb-4 px-6 bg-white border-b border-gray-100 flex items-center gap-4 sticky top-0 z-10">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors">
          <span className="material-icons-round text-2xl text-gray-700">arrow_back</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={pet.imageUrl} className="w-10 h-10 rounded-full object-cover border border-gray-100" alt={pet.name} />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h2 className="text-sm font-bold text-gray-900">{pet.name} {getStatusText(status)}</h2>
            <p className="text-[10px] text-gray-400 font-medium">{pet.ownerName || '投稿者'}（在线）</p>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 py-6 space-y-6 no-scrollbar"
      >
        <div className="flex justify-center mb-4">
          <span className="text-[10px] font-bold text-gray-400 bg-gray-200/50 px-3 py-1 rounded-full uppercase tracking-wider">今日</span>
        </div>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
          >
            <div className="flex items-end gap-2 max-w-[85%]">
              {msg.sender === 'user' && <span className="text-[9px] text-gray-400 pb-1 font-medium">{msg.timestamp}</span>}
              <div className={`px-4 py-3 rounded-2xl text-sm font-medium shadow-sm ${msg.sender === 'user'
                ? 'bg-primary text-white rounded-tr-none'
                : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                }`}>
                {msg.text}
              </div>
              {msg.sender === 'owner' && <span className="text-[9px] text-gray-400 pb-1 font-medium">{msg.timestamp}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white border-t border-gray-100 pb-safe">
        <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-2 pr-3 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
          <button className="p-2 text-gray-400 hover:text-primary transition-colors">
            <span className="material-icons-round">add_circle_outline</span>
          </button>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="メッセージを入力..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 placeholder-gray-400 font-medium"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className={`p-2 rounded-xl transition-all ${inputValue.trim() ? 'bg-primary text-white shadow-primary active:scale-90' : 'text-gray-300'
              }`}
          >
            <span className="material-icons-round">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
