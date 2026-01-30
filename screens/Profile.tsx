
import React from 'react';
import { UserProgress, CharacterId } from '../types';
import { CHARACTERS } from '../constants';

interface Props {
  progress: UserProgress;
  onBack: () => void;
}

export default function Profile({ progress, onBack }: Props) {
  const activeChar = CHARACTERS.find(c => c.id === progress.selectedCharacterId) || CHARACTERS[0];
  const currentLvIndex = Math.min(4, Math.floor(progress.completedDays.length / 10));
  const lv = currentLvIndex + 1;

  return (
    <div className="flex flex-col h-full bg-background-dark">
      <header className="p-4 flex items-center gap-4 bg-black/40 backdrop-blur-md">
        <button onClick={onBack} className="p-2 text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-xl font-bold uppercase tracking-tight">Hero Profile</h2>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Character Showcase */}
        <div className="flex flex-col items-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150"></div>
            <div className="relative size-48 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
              <img src={activeChar.evolutionImages[currentLvIndex]} className="w-full h-full object-cover" alt="Hero" />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-primary px-6 py-2 rounded-full font-black italic shadow-xl">
              LEVEL {lv}
            </div>
          </div>
          <div className="mt-8 text-center">
            <h1 className="text-3xl font-black tracking-tight">{progress.nickname}</h1>
            <p className="text-primary font-bold tracking-widest uppercase text-xs">{activeChar.title}</p>
          </div>
        </div>

        {/* Evolution Path */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/40 border-b border-white/5 pb-2">Evolution Path</h3>
          <div className="flex justify-between items-center px-2">
            {activeChar.evolutionImages.map((img, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className={`size-12 rounded-lg overflow-hidden border-2 transition-all ${i <= currentLvIndex ? 'border-primary shadow-[0_0_10px_rgba(236,19,30,0.5)] opacity-100 scale-110' : 'border-white/10 opacity-30 grayscale'}`}>
                  <img src={img} className="w-full h-full object-cover" alt={`Lv.${i+1}`} />
                </div>
                <span className={`text-[8px] font-black ${i <= currentLvIndex ? 'text-primary' : 'text-white/20'}`}>Lv.{i+1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Stats */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-white/5 p-5 rounded-2xl border border-white/10 flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-primary mb-2">menu_book</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Words Mastered</span>
              <span className="text-xl font-black">{progress.completedDays.length * 20}</span>
           </div>
           <div className="bg-white/5 p-5 rounded-2xl border border-white/10 flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-yellow-400 mb-2">bolt</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Wealth</span>
              <span className="text-xl font-black">{progress.gold} G</span>
           </div>
        </div>

        {/* Badge Collection */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/40 border-b border-white/5 pb-2">Unlocked Badges</h3>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={`shrink-0 size-20 rounded-full flex items-center justify-center border-2 ${i < lv ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-dashed border-white/20 text-white/20'}`}>
                <span className="material-symbols-outlined text-3xl">{['shield', 'bolt', 'school', 'emoji_events', 'grade'][i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
