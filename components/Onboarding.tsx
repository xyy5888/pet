
import React from 'react';

interface Props {
  onStart: () => void;
  onLogin: () => void;
}

const Onboarding: React.FC<Props> = ({ onStart, onLogin }) => {
  return (
    <div className="h-screen flex flex-col items-center justify-between px-8 py-12 bg-white relative transition-colors duration-300">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none z-0"></div>

      <div className="flex-1 flex flex-col items-center justify-center relative w-full mb-8 z-10">
        <div className="absolute inset-0 m-auto w-72 h-72 bg-white rounded-full shadow-lg opacity-60 animate-pulse"></div>
        <div className="relative w-full aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl ring-8 ring-white/50">
          <img
            alt="Welcome Pet"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE4NvAUG_OQFHEhNQFNlesmJEyC3YhuiCr8AHGvDKSfi0j114RndmNUyNNxn9ecmxA7GBnQ-QeMphzUM8ycPVNLpDfDDDehR2I37l3lYUAhRtnJWFWVt3fjOAxQkLeeZn5N_vnRkJkE73Bbzcbf42s6UnKjyuUe05jX0l17YgHFT6vkTIWolA4JSmBAsznxncP2TLfmxDhloofZ0TCNg7-_2EWuKGf94PwJ9AgAtfQG3FVMJuNWnSCd_bOgmIzw9Mxhg-Mkq3GZGI"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-20"></div>
        </div>
      </div>

      <div className="w-full text-center space-y-4 mb-10 z-10">
        <div className="flex justify-center space-x-2 mb-4">
          <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-primary/30"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-primary/30"></div>
        </div>
        <h1 className="text-3xl font-bold text-[#4A3B32] leading-tight">
          新しい家族との<br />出会いを。
        </h1>
        <p className="text-[#4A3B32]/70 text-base leading-relaxed">
          里親を待っているペットたちが、<br />あなたの優しさを待っています。
        </p>
      </div>

      <div className="w-full space-y-4 flex flex-col items-center z-10">
        <button
          onClick={onStart}
          className="w-full py-4 bg-primary hover:bg-primary-dark text-white font-bold text-lg rounded-full shadow-primary transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <span>はじめる</span>
          <span className="material-icons-round text-xl">arrow_forward</span>
        </button>
        <button
          onClick={onLogin}
          className="py-2 text-[#4A3B32]/70 font-medium text-base hover:text-primary transition-colors"
        >
          ログイン
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
