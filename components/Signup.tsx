import React, { useState } from 'react';
import { api } from '../src/services/api';

interface Props {
    onBack: () => void;
    onSubmit: (userId: string, userName: string) => void;
    onLogin: () => void;
}

const Signup: React.FC<Props> = ({ onBack, onSubmit, onLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [password, setPassword] = useState('');
    const [agreed, setAgreed] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email || !phone || !address || !password) {
            alert('すべての項目を入力してください。');
            return;
        }
        if (!agreed) {
            alert('利用規約とプライバシーポリシーに同意してください。');
            return;
        }
        try {
            const userId = await api.createUser(name, email, phone, address, address);
            onSubmit(userId, name);
        } catch (error) {
            console.error('Signup error:', error);
            alert('登録に失敗しました。もう一度お試しください。');
        }
    };

    return (
        <div className="h-screen bg-white flex flex-col items-center px-8 pt-12 relative">
            <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[#FFF8F0] to-transparent pointer-events-none -z-10"></div>

            {/* Back Button */}
            <div className="w-full flex justify-start mb-8">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                    <span className="material-icons-round text-gray-700">arrow_back</span>
                </button>
            </div>

            <div className="w-full mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">PawPalsに参加</h1>
                <p className="text-gray-500 text-sm">アカウントを作成して、里親探しを始めましょう。</p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-5">
                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 pl-1">ニックネーム</label>
                    <div className="relative">
                        <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">person_outline</span>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="お名前を入力してください"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-transparent focus:bg-white focus:border-primary/30 focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium placeholder-gray-400"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 pl-1">メールアドレス</label>
                    <div className="relative">
                        <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">mail_outline</span>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="example@mail.com"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-transparent focus:bg-white focus:border-primary/30 focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium placeholder-gray-400"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 pl-1">電話番号</label>
                    <div className="relative">
                        <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">phone</span>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="090-1234-5678"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-transparent focus:bg-white focus:border-primary/30 focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium placeholder-gray-400"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 pl-1">住所</label>
                    <div className="relative">
                        <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">home</span>
                        <input
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="東京都渋谷区..."
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-transparent focus:bg-white focus:border-primary/30 focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium placeholder-gray-400"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 pl-1">パスワード</label>
                    <div className="relative">
                        <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">lock_outline</span>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="6文字以上"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-transparent focus:bg-white focus:border-primary/30 focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium placeholder-gray-400"
                        />
                    </div>
                </div>

                <div className="flex items-start gap-3 pt-2 px-1">
                    <div className="relative flex items-center">
                        <input
                            type="checkbox"
                            id="agreement"
                            checked={agreed}
                            onChange={(e) => setAgreed(e.target.checked)}
                            className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-gray-300 transition-all checked:border-primary checked:bg-primary"
                        />
                        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 pointer-events-none material-icons-round text-sm">check</span>
                    </div>
                    <label htmlFor="agreement" className="text-xs text-gray-500 leading-relaxed pt-0.5">
                        <span className="text-primary font-bold">利用規約</span>と<span className="text-primary font-bold">プライバシーポリシー</span>に同意し、里親として責任を持って動物を大切にすることを約束します。
                    </label>
                </div>

                <button
                    type="submit"
                    className="w-full py-4 mt-4 bg-primary hover:bg-primary-dark text-white font-bold text-lg rounded-2xl shadow-primary shadow-lg/30 transition-all active:scale-95 flex items-center justify-center"
                >
                    登録して探索を始める
                </button>
            </form>

            <div className="mt-auto mb-8 w-full">
                <div className="relative flex items-center justify-center mb-6">
                    <div className="absolute w-full border-t border-gray-100"></div>
                    <span className="relative bg-white px-4 text-xs text-gray-400 font-medium">または</span>
                </div>
                <div className="flex justify-center gap-6">
                    <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors">
                        <img src="https://simpleicons.org/icons/google.svg" className="w-5 h-5 opacity-60" alt="Google" />
                    </button>
                    <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors">
                        <img src="https://simpleicons.org/icons/apple.svg" className="w-5 h-5 opacity-60" alt="Apple" />
                    </button>
                </div>
            </div>

            <div className="mt-8 text-center">
                <p className="text-sm text-gray-500">
                    すでにアカウントをお持ちですか？{' '}
                    <button
                        onClick={onLogin}
                        className="text-primary font-bold hover:underline"
                    >
                        ログイン
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Signup;
