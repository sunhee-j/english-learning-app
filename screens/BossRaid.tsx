
import React, { useState, useEffect, useMemo } from 'react';
import { DayData, Character } from '../types';

interface Props {
  dayData: DayData;
  character: Character;
  onComplete: (score: number) => void;
  onBack: () => void;
}

export default function BossRaid({ dayData, character, onComplete, onBack }: Props) {
  const [bossHp, setBossHp] = useState(100);
  const [heroHp, setHeroHp] = useState(100);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showBlast, setShowBlast] = useState(false);
  const [timer, setTimer] = useState(15);
  const [isWrong, setIsWrong] = useState(false);

  const word = dayData.words[currentIndex % dayData.words.length];
  
  const options = useMemo(() => {
    const wrongPool = dayData.words
      .filter(w => w.id !== word.id)
      .map(w => w.meaning)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [word.meaning, ...wrongPool].sort(() => Math.random() - 0.5);
  }, [currentIndex, dayData.words, word]);

  useEffect(() => {
    const t = setInterval(() => {
      setTimer(prev => {
        if (prev <= 0) {
          handleWrong();
          return 15;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [currentIndex]);

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const handleCorrect = () => {
    setShowBlast(true);
    speak(word.term);
    setBossHp(prev => Math.max(0, prev - (100 / dayData.words.length)));
    
    setTimeout(() => {
      setShowBlast(false);
      if (bossHp <= (100 / dayData.words.length) + 1) {
        onComplete(100);
      } else {
        setCurrentIndex(currentIndex + 1);
        setTimer(15);
      }
    }, 600);
  };

  const handleWrong = () => {
    setIsWrong(true);
    setHeroHp(prev => Math.max(0, prev - 25));
    
    setTimeout(() => {
      setIsWrong(false);
      if (heroHp <= 25) {
         alert("모험가여, 쓰러지셨군요... 다시 수련하고 도전하세요!");
         onBack();
      } else {
         setCurrentIndex(currentIndex + 1);
         setTimer(15);
      }
    }, 600);
  };

  return (
    <div className="flex flex-col h-full bg-background-dark overflow-hidden relative">
      <div className={`absolute inset-0 bg-red-600/5 transition-opacity duration-300 ${isWrong ? 'opacity-100' : 'opacity-0'}`}></div>

      <div className="relative h-[45%] w-full overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop')` }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-black/80"></div>
        
        <div className="relative z-10 p-6 space-y-4">
           <div className="flex flex-col gap-1.5">
             <div className="flex justify-between items-end">
               <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-red-500 text-sm animate-pulse">warning</span>
                  <span className="text-red-500 font-black italic tracking-tighter text-2xl drop-shadow-lg">ANCIENT OVERLORD</span>
               </div>
               <span className="text-white/60 text-[10px] font-black uppercase tracking-widest">{Math.ceil(bossHp)}% HP</span>
             </div>
             <div className="h-4 w-full bg-white/5 rounded-full border border-white/10 p-0.5 overflow-hidden">
               <div className="h-full bg-gradient-to-r from-red-800 to-red-500 transition-all duration-500 rounded-full relative" style={{ width: `${bossHp}%` }}>
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
               </div>
             </div>
           </div>

           <div className="flex justify-center">
             <div className={`relative size-20 rounded-full border-4 flex items-center justify-center transition-colors ${timer < 5 ? 'border-red-500 text-red-500 animate-bounce' : 'border-primary/40 text-white'}`}>
                <span className="text-3xl font-black italic">{timer}</span>
                <svg className="absolute inset-0 size-20 -rotate-90">
                  <circle 
                    cx="40" cy="40" r="36" 
                    fill="none" stroke="currentColor" strokeWidth="4" 
                    strokeDasharray="226" 
                    strokeDashoffset={226 - (226 * timer / 15)}
                    className="transition-all duration-1000 ease-linear opacity-20"
                  />
                </svg>
             </div>
           </div>
        </div>

        <div className="absolute bottom-6 left-0 w-full flex justify-between px-10 items-end z-20 pointer-events-none">
          <div className={`transition-transform duration-300 ${showBlast ? 'translate-x-12 scale-125' : isWrong ? '-translate-x-4 grayscale' : ''}`}>
            {/* 현재 단계의 이미지를 사용 */}
            <img src={character.evolutionImages[0]} className="size-28 object-contain filter drop-shadow-2xl rounded-2xl border-2 border-primary/50" alt="Hero" />
            <div className="h-2 w-full bg-blue-500/20 rounded-full mt-2 overflow-hidden border border-blue-500/30">
              <div className="h-full bg-blue-500 transition-all" style={{ width: `${heroHp}%` }}></div>
            </div>
          </div>
          
          <div className={`transition-all duration-300 ${isWrong ? 'scale-150' : showBlast ? 'grayscale blur-sm' : 'animate-float'}`}>
             <span className="material-symbols-outlined text-[10rem] text-red-600 opacity-60 drop-shadow-[0_0_50px_rgba(255,0,0,0.5)]">skull</span>
          </div>
        </div>

        {showBlast && (
          <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
            <div className="size-96 bg-primary/30 rounded-full animate-ping blur-3xl"></div>
            <h2 className="text-white text-7xl font-black italic drop-shadow-[0_0_30px_rgba(255,255,255,0.8)] animate-in zoom-in duration-200">SLASH!</h2>
          </div>
        )}
      </div>

      <div className="flex-1 bg-background-dark rounded-t-[4rem] p-10 -mt-10 relative z-40 border-t border-white/10 flex flex-col gap-8 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <div className="text-center space-y-3">
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Ancient Language Detected</p>
          <h3 className="text-6xl font-black tracking-tighter uppercase text-white drop-shadow-md">{word.term}</h3>
        </div>

        <div className="grid grid-cols-1 gap-4 flex-1">
          {options.map((opt, i) => (
            <button
              key={i}
              onClick={() => opt === word.meaning ? handleCorrect() : handleWrong()}
              className="group w-full py-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-primary/20 hover:border-primary/50 transition-all font-bold text-xl active:scale-95 flex items-center justify-center relative overflow-hidden"
            >
              <span className="relative z-10">{opt}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
