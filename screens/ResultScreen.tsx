
import React from 'react';
import { UserProgress } from '../types';

interface Props {
  result: { score: number; rank: string; xpGained: number; goldGained: number };
  progress: UserProgress;
  onContinue: () => void;
}

export default function ResultScreen({ result, progress, onContinue }: Props) {
  return (
    <div className="flex flex-col h-full bg-[#180a0a] p-6 text-center">
      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-150 animate-pulse"></div>
          <h1 className="text-[100px] font-black italic tracking-tighter text-primary drop-shadow-[0_0_20px_rgba(236,19,30,0.8)] leading-none">
            {result.rank}
          </h1>
          <p className="text-white font-bold uppercase tracking-[0.4em] -mt-4 opacity-80">Mission Rank</p>
        </div>

        <div className="w-full space-y-4">
          <h2 className="text-3xl font-black uppercase">Victory Achieved!</h2>
          <p className="text-gray-400 text-sm leading-relaxed max-w-[280px] mx-auto">
             당신의 용기로 몬스터를 물리치고 지혜의 파편을 획득했습니다.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full max-w-[320px]">
          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex flex-col items-center">
             <span className="material-symbols-outlined text-primary text-3xl mb-2">auto_awesome</span>
             <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">XP Gained</span>
             <span className="text-2xl font-black">+{result.xpGained}</span>
          </div>
          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex flex-col items-center">
             <span className="material-symbols-outlined text-yellow-400 text-3xl mb-2">stars</span>
             <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Gold Secure</span>
             <span className="text-2xl font-black">+{result.goldGained}</span>
          </div>
        </div>

        <div className="w-full max-w-[320px] bg-white/5 p-4 rounded-xl space-y-2">
          <div className="flex justify-between items-center px-1">
             <span className="text-xs font-bold uppercase text-gray-400">Total Progress</span>
             <span className="text-xs font-bold text-primary">{progress.completedDays.length}/60 Days</span>
          </div>
          <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
             <div className="h-full bg-primary" style={{ width: `${(progress.completedDays.length / 60) * 100}%` }}></div>
          </div>
        </div>
      </div>

      <button 
        onClick={onContinue}
        className="w-full py-5 bg-primary rounded-full text-white font-black text-xl tracking-[0.1em] shadow-xl shadow-primary/20 active:scale-95 transition-transform flex items-center justify-center gap-3 mt-auto mb-4"
      >
        <span className="material-symbols-outlined">explore</span>
        월드맵으로 복귀
      </button>
    </div>
  );
}
