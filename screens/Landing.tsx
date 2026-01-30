
import React, { useState } from 'react';

interface Props {
  onStart: (nickname: string) => void;
}

export default function Landing({ onStart }: Props) {
  const [nickname, setNickname] = useState('');

  return (
    <div className="flex flex-col h-full relative overflow-hidden bg-background-dark">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] size-80 bg-primary/20 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] size-80 bg-blue-600/10 blur-[100px] rounded-full"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-between p-8 pt-20">
        <div className="text-center space-y-4">
          <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/30 rounded-full mb-4">
            <span className="text-primary text-[10px] font-black uppercase tracking-[0.2em]">60 Days Master Quest</span>
          </div>
          <h1 className="text-5xl font-black italic tracking-tighter leading-[0.9]">
            WORD<br/>
            <span className="text-primary drop-shadow-[0_0_15px_rgba(236,19,30,0.5)]">SLAYER</span>
          </h1>
          <p className="text-gray-400 font-medium text-sm max-w-[240px] mx-auto leading-relaxed">
            침묵에 빠진 어휘의 왕국을 구하라!<br/>
            주니어 능률 VOCA 1,200단어를 정복하고<br/>
            전설의 영웅이 될 시간입니다.
          </p>
        </div>

        <div className="w-full space-y-8 mb-12">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 px-1">Register Your Legend</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="전설의 이름을 입력하세요" 
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-primary focus:bg-white/10 transition-all text-white text-lg font-bold"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 size-2 bg-primary rounded-full animate-ping"></div>
            </div>
          </div>

          <button 
            disabled={!nickname.trim()}
            onClick={() => onStart(nickname)}
            className="w-full py-6 bg-primary rounded-2xl text-white font-black text-xl tracking-[0.1em] uppercase shadow-2xl shadow-primary/40 disabled:opacity-50 disabled:grayscale transition-all active:scale-95 flex items-center justify-center gap-3 group"
          >
            모험 시작하기
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>

        <div className="flex gap-8 text-white/20">
          <span className="material-symbols-outlined text-4xl">swords</span>
          <span className="material-symbols-outlined text-4xl">auto_stories</span>
          <span className="material-symbols-outlined text-4xl">castle</span>
        </div>
      </div>
    </div>
  );
}
