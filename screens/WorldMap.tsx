
import React from 'react';
import { REGIONS, CHARACTERS } from '../constants';
import { UserProgress } from '../types';

interface Props {
  progress: UserProgress;
  onDaySelect: (day: number) => void;
  onProfileClick: () => void;
}

export default function WorldMap({ progress, onDaySelect, onProfileClick }: Props) {
  const activeChar = CHARACTERS.find(c => c.id === progress.selectedCharacterId) || CHARACTERS[0];
  
  // 1-5 levels based on completed days
  const lvIndex = Math.min(4, Math.floor(progress.completedDays.length / 10));
  const growthStage = lvIndex + 1;

  return (
    <div className="flex flex-col h-full bg-[#1a0f0f]">
      {/* Top Bar */}
      <div className="p-4 flex items-center justify-between z-20 backdrop-blur-md bg-black/30 sticky top-0 border-b border-white/5">
        <div className="flex items-center gap-3" onClick={onProfileClick}>
          <div className="relative cursor-pointer">
            <div className="size-12 rounded-full border-2 border-primary overflow-hidden">
              <img src={activeChar.evolutionImages[lvIndex]} className="w-full h-full object-cover" alt="Hero" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-primary text-[10px] font-black px-1.5 rounded-full border border-background-dark">
              Lv.{growthStage}
            </div>
          </div>
          <div>
            <h2 className="text-white font-bold leading-none">{progress.nickname}</h2>
            <div className="flex items-center gap-1 mt-1">
              <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${(progress.completedDays.length % 10) * 10}%` }}></div>
              </div>
              <span className="text-[9px] font-bold text-primary">{progress.completedDays.length}/60 Days</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
           <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
             <span className="material-symbols-outlined text-yellow-400 text-sm">stars</span>
             <span className="text-sm font-bold">{progress.gold}</span>
           </div>
        </div>
      </div>

      {/* Map Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-8 scroll-smooth pb-10">
        <header className="text-center py-4">
          <h1 className="text-2xl font-black text-white italic tracking-tighter">THE WORLD OF VOCA</h1>
          <p className="text-xs text-gray-500 uppercase tracking-widest">60일간의 정복 여정</p>
        </header>

        {REGIONS.map((region, ridx) => (
          <div key={region.id} className="space-y-4">
            <div className="flex items-center gap-3">
              <div className={`h-px flex-1 bg-gradient-to-r from-transparent ${ridx % 2 === 0 ? 'to-primary/40' : 'to-blue-500/40'}`}></div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-white/60">{region.name}</span>
              <div className={`h-px flex-1 bg-gradient-to-l from-transparent ${ridx % 2 === 0 ? 'to-primary/40' : 'to-blue-500/40'}`}></div>
            </div>

            <div className="grid grid-cols-5 gap-3">
              {Array.from({ length: 10 }, (_, i) => {
                const dayNum = region.range[0] + i;
                const isCompleted = progress.completedDays.includes(dayNum);
                const isCurrent = dayNum === (progress.completedDays.length + 1);
                
                return (
                  <button
                    key={dayNum}
                    onClick={() => onDaySelect(dayNum)}
                    className={`
                      aspect-square rounded-xl flex flex-col items-center justify-center transition-all relative
                      ${isCompleted ? 'bg-primary/20 border border-primary/50' : isCurrent ? 'bg-white border-2 border-primary animate-pulse' : 'bg-white/5 border border-white/10 opacity-60'}
                    `}
                  >
                    <span className={`text-[10px] font-black ${isCurrent ? 'text-primary' : 'text-white'}`}>Day</span>
                    <span className={`text-lg font-black leading-none ${isCurrent ? 'text-primary' : 'text-white'}`}>{dayNum}</span>
                    {isCompleted && (
                      <div className="absolute -top-1 -right-1 bg-primary rounded-full size-4 flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-[10px] font-black">check</span>
                      </div>
                    )}
                    {dayNum % 10 === 0 && (
                      <span className="material-symbols-outlined absolute -bottom-1 right-[-4px] text-red-500 text-sm">skull</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Bar */}
      <nav className="p-4 bg-background-dark/90 backdrop-blur-xl border-t border-white/10 flex justify-around">
        <button className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined fill-1">map</span>
          <span className="text-[10px] font-bold">World</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-500">
          <span className="material-symbols-outlined">school</span>
          <span className="text-[10px] font-bold">Learn</span>
        </button>
        <button onClick={onProfileClick} className="flex flex-col items-center gap-1 text-gray-500">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold">Hero</span>
        </button>
      </nav>
    </div>
  );
}
