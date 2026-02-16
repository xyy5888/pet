import React, { useState } from 'react';
import { api } from '../src/services/api';

interface Props {
    onBack: () => void;
    onLogin: (userId: string, userName: string) => void;
    onSignup: () => void;
}

const Login: React.FC<Props> = ({ onBack, onLogin, onSignup }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            alert('メールアドレスとパスワードを入力してください。');
            return;
        }

        try {
            // Call login API
            const { userId, userName } = await api.login(email, password);
            onLogin(userId, userName);
        } catch (error) {
            console.error('Login error:', error);
            alert('ログインに失敗しました。メールアドレスとパスワードを確認してください。');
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
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">おかえりなさい</h1>
                <p className="text-gray-500 text-sm">アカウントにログインしてください。</p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-5">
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
                    <label className="text-xs font-bold text-gray-400 pl-1">パスワード</label>
                    <div className="relative">
                        <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">lock_outline</span>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="パスワードを入力"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-transparent focus:bg-white focus:border-primary/30 focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium placeholder-gray-400"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full py-4 mt-4 bg-primary hover:bg-primary-dark text-white font-bold text-lg rounded-2xl shadow-primary shadow-lg/30 transition-all active:scale-95 flex items-center justify-center"
                >
                    ログイン
                </button>
            </form>

            <div className="mt-8 text-center">
                <p className="text-sm text-gray-500">
                    アカウントをお持ちでないですか？{' '}
                    <button
                        onClick={onSignup}
                        className="text-primary font-bold hover:underline"
                    >
                        新規登録
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Login;
