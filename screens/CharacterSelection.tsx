
import React, { useState } from 'react';
import { CHARACTERS } from '../constants';
import { CharacterId } from '../types';

interface Props {
  nickname: string;
  onComplete: (id: CharacterId) => void;
}

export default function CharacterSelection({ nickname, onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const char = CHARACTERS[index];

  const handleNext = () => setIndex((index + 1) % CHARACTERS.length);
  const handlePrev = () => setIndex((index - 1 + CHARACTERS.length) % CHARACTERS.length);

  return (
    <div className="flex flex-col h-full bg-background-dark p-6">
      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
        <header className="text-center">
          <p className="text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-1">{nickname}, Your Guardian Awaits</p>
          <h1 className="text-3xl font-black tracking-tight text-white mb-2">수호 영웅 선택</h1>
          <p className="text-gray-500 text-xs">함께 여정을 떠날 파트너를 결정하세요</p>
        </header>

        {/* Character Card Slider */}
        <div className="relative w-full aspect-[3/4.2] max-w-[320px] group">
          <button 
            onClick={handlePrev} 
            className="absolute left-[-15px] top-1/2 -translate-y-1/2 z-30 bg-black/60 border border-white/20 p-3 rounded-full backdrop-blur-md active:scale-90 transition-transform"
          >
            <span className="material-symbols-outlined text-white">chevron_left</span>
          </button>
          
          <div className="w-full h-full rounded-[2.5rem] overflow-hidden border-2 border-white/10 relative shadow-2xl bg-black">
            <img 
              key={char.id}
              src={char.evolutionImages[4]} 
              alt={char.name} 
              className="w-full h-full object-cover animate-in fade-in zoom-in duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
            
            {/* Overlay Info */}
            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-primary text-[8px] font-black rounded uppercase">{char.element}</span>
                <span className="text-[10px] font-bold text-white/60">Final Evolution</span>
              </div>
              <h2 className="text-3xl font-black text-white italic tracking-tighter mb-1">{char.name}</h2>
              <p className="text-primary font-bold text-xs uppercase tracking-widest">{char.title}</p>
            </div>
          </div>

          <button 
            onClick={handleNext} 
            className="absolute right-[-15px] top-1/2 -translate-y-1/2 z-30 bg-black/60 border border-white/20 p-3 rounded-full backdrop-blur-md active:scale-90 transition-transform"
          >
            <span className="material-symbols-outlined text-white">chevron_right</span>
          </button>
        </div>

        {/* Specs Panel */}
        <div className="w-full max-w-[320px] bg-white/5 p-6 rounded-3xl border border-white/10 space-y-4">
          <div className="space-y-1">
             <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40">Abilities</h4>
             <p className="text-sm text-gray-300 font-medium leading-relaxed">{char.description}</p>
          </div>
          
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(char.stats).map(([key, val]) => (
              <div key={key} className="bg-black/40 p-2 rounded-xl border border-white/5 text-center">
                <span className="block text-[8px] font-black uppercase text-gray-500">{key}</span>
                <span className="text-sm font-black text-white">{val}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-white/5">
             <span className="material-symbols-outlined text-primary text-sm">stars</span>
             <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{char.specialization}</span>
          </div>
        </div>
      </div>

      <button 
        onClick={() => onComplete(char.id)}
        className="w-full py-5 bg-primary rounded-2xl text-white font-black text-xl tracking-[0.1em] uppercase shadow-xl shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-3 mt-8 mb-4"
      >
        <span className="material-symbols-outlined">auto_fix_high</span>
        계약하고 여정 시작
      </button>
    </div>
  );
}
