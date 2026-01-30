
import React, { useState, useEffect, useMemo } from 'react';
import { LearningMode, DayData, Character, Word } from '../types';

interface Props {
  mode: LearningMode;
  dayData: DayData;
  character: Character;
  onComplete: (score: number) => void;
  onBack: () => void;
}

export default function LearningModule({ mode, dayData, character, onComplete, onBack }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [scrambledLetters, setScrambledLetters] = useState<string[]>([]);
  const [userLetters, setUserLetters] = useState<string[]>([]);

  const word = dayData.words[currentIndex];

  // Helper for Spelling Game
  useEffect(() => {
    if (mode === LearningMode.SPELLING && word) {
      const letters = word.term.split('').sort(() => Math.random() - 0.5);
      setScrambledLetters(letters);
      setUserLetters([]);
    }
  }, [currentIndex, mode, word]);

  const handleNext = () => {
    if (currentIndex < dayData.words.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setInputValue('');
      setFeedback(null);
      setCurrentSentenceIndex(0);
    } else {
      onComplete(100);
    }
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const checkAnswer = () => {
    if (inputValue.toLowerCase().trim() === word.term.toLowerCase()) {
      setFeedback('correct');
      speak(word.term);
      setTimeout(handleNext, 800);
    } else {
      setFeedback('wrong');
    }
  };

  const handleLetterClick = (letter: string, index: number) => {
    const newScrambled = [...scrambledLetters];
    newScrambled.splice(index, 1);
    setScrambledLetters(newScrambled);
    
    const newUserLetters = [...userLetters, letter];
    setUserLetters(newUserLetters);

    if (newUserLetters.length === word.term.length) {
      if (newUserLetters.join('').toLowerCase() === word.term.toLowerCase()) {
        setFeedback('correct');
        speak(word.term);
        setTimeout(handleNext, 800);
      } else {
        setFeedback('wrong');
        setTimeout(() => {
          setScrambledLetters(word.term.split('').sort(() => Math.random() - 0.5));
          setUserLetters([]);
          setFeedback(null);
        }, 1000);
      }
    }
  };

  return (
    <div className="flex flex-col h-full bg-background-dark p-6 overflow-hidden">
      <header className="flex items-center justify-between mb-6 z-10">
        <button onClick={onBack} className="p-2 bg-white/5 rounded-full"><span className="material-symbols-outlined">close</span></button>
        <div className="flex-1 px-4">
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all duration-500" style={{ width: `${(currentIndex / dayData.words.length) * 100}%` }}></div>
          </div>
        </div>
        <span className="text-[10px] font-black tracking-widest uppercase opacity-60">{currentIndex + 1} / {dayData.words.length}</span>
      </header>

      <div className="flex-1 flex flex-col relative z-10">
        
        {/* 1. 단어장 (OVERVIEW) */}
        {mode === LearningMode.OVERVIEW && (
          <div className="flex-1 flex flex-col space-y-4">
            <div className="text-center py-4">
              <h2 className="text-2xl font-black italic tracking-tighter">WEAPONS REVEALED</h2>
              <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">오늘 정복할 20개의 어휘 리스트</p>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
              {dayData.words.map((w, i) => (
                <div key={w.id} className="group flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-primary/50 transition-all">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-black text-white/20">{(i+1).toString().padStart(2, '0')}</span>
                    <div>
                      <h4 className="text-lg font-black text-white group-hover:text-primary transition-colors">{w.term}</h4>
                      <p className="text-sm text-gray-400">{w.meaning}</p>
                    </div>
                  </div>
                  <button onClick={() => speak(w.term)} className="size-10 rounded-xl bg-white/5 flex items-center justify-center text-primary active:scale-90 transition-transform">
                    <span className="material-symbols-outlined text-lg">volume_up</span>
                  </button>
                </div>
              ))}
            </div>
            <button onClick={() => onComplete(100)} className="w-full py-5 bg-primary rounded-2xl font-black text-xl shadow-lg shadow-primary/20 active:scale-95 transition-transform mt-4">준비 완료, 전장으로!</button>
          </div>
        )}

        {/* 2. 스마트 암기 (MEMORIZE) */}
        {mode === LearningMode.MEMORIZE && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="size-64 bg-white/5 rounded-3xl border-2 border-primary/20 hero-glow flex flex-col items-center justify-center p-8 text-center group active:scale-95 transition-transform">
               <h2 className="text-5xl font-black tracking-tight mb-2">{word.term}</h2>
               <div className="h-px w-12 bg-primary/30 mb-4"></div>
               <p className="text-2xl font-bold text-primary">{word.meaning}</p>
            </div>
            <div className="w-full bg-white/5 p-6 rounded-2xl border border-white/10 italic text-center text-gray-400">
               "{word.sentences[0]}"
            </div>
            <div className="flex gap-4 w-full">
              <button onClick={() => speak(word.term)} className="flex-1 py-4 bg-white/5 rounded-2xl font-bold flex items-center justify-center gap-2 border border-white/10">
                <span className="material-symbols-outlined">volume_up</span> 듣기
              </button>
              <button onClick={handleNext} className="flex-1 py-4 bg-primary rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                알겠어요 <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        )}

        {/* 3. 받아쓰기 (DICTATION) */}
        {mode === LearningMode.DICTATION && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-12">
            <button onClick={() => speak(word.term)} className="size-32 rounded-full bg-primary/20 border-2 border-primary text-primary flex items-center justify-center animate-pulse hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-5xl">volume_up</span>
            </button>
            <div className="w-full space-y-4">
              <p className="text-center text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Type what you hear</p>
              <input 
                type="text" 
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && checkAnswer()}
                className={`w-full bg-transparent border-b-4 text-center text-5xl font-black outline-none pb-4 uppercase tracking-widest transition-colors ${feedback === 'correct' ? 'border-green-500 text-green-500' : feedback === 'wrong' ? 'border-red-500 text-red-500' : 'border-white/20'}`}
                placeholder="..."
                autoFocus
              />
              <p className="text-center text-xl font-bold text-primary/80">{word.meaning}</p>
            </div>
            <button onClick={checkAnswer} className="w-full py-5 bg-primary rounded-2xl font-black text-xl">ATTACK!</button>
          </div>
        )}

        {/* 4. 빈칸 채우기 (BLANK_FILL) */}
        {mode === LearningMode.BLANK_FILL && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-10">
             <div className="bg-white/5 p-8 rounded-3xl border border-white/10 w-full text-center space-y-6">
                <p className="text-2xl font-bold leading-relaxed text-gray-300">
                  {word.sentences[0].split(new RegExp(`(${word.term})`, 'gi')).map((part, i) => 
                    part.toLowerCase() === word.term.toLowerCase() ? 
                    <span key={i} className="text-primary border-b-2 border-primary px-2 font-black">____</span> : 
                    part
                  )}
                </p>
                <div className="h-px w-full bg-white/10"></div>
                <p className="text-lg font-medium text-gray-500 italic">의미: {word.meaning}</p>
             </div>
             <div className="w-full space-y-4">
               <input 
                type="text" 
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && checkAnswer()}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-center text-2xl font-bold outline-none focus:border-primary"
                placeholder="빈칸에 들어갈 단어는?"
               />
               <button onClick={checkAnswer} className="w-full py-5 bg-primary rounded-2xl font-black text-xl">SUBMIT</button>
             </div>
          </div>
        )}

        {/* 5. 철자 맞추기 (SPELLING) */}
        {mode === LearningMode.SPELLING && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-12">
            <div className="text-center">
              <h3 className="text-2xl font-black text-primary mb-2">{word.meaning}</h3>
              <p className="text-xs text-gray-500 uppercase">철자를 순서대로 맞춰보세요</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 min-h-[60px]">
              {userLetters.map((l, i) => (
                <div key={i} className="size-14 bg-primary rounded-xl flex items-center justify-center text-2xl font-black shadow-lg shadow-primary/20 animate-in zoom-in duration-200 uppercase">
                  {l}
                </div>
              ))}
              {Array.from({ length: word.term.length - userLetters.length }).map((_, i) => (
                <div key={i} className="size-14 border-2 border-dashed border-white/10 rounded-xl"></div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {scrambledLetters.map((l, i) => (
                <button 
                  key={i} 
                  onClick={() => handleLetterClick(l, i)}
                  className="size-14 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-2xl font-black hover:bg-white/10 active:scale-90 transition-all uppercase"
                >
                  {l}
                </button>
              ))}
            </div>

            {feedback === 'wrong' && <p className="text-red-500 font-bold animate-bounce">다시 시도하세요!</p>}
          </div>
        )}

        {/* 6. 문장 학습 (SENTENCES) */}
        {mode === LearningMode.SENTENCES && (
          <div className="flex-1 flex flex-col space-y-8">
            <div className="text-center space-y-2">
               <h2 className="text-4xl font-black text-primary tracking-tighter uppercase">{word.term}</h2>
               <p className="text-gray-400 font-bold">{word.meaning}</p>
            </div>
            
            <div className="flex-1 flex flex-col gap-3">
               <p className="text-[10px] font-black uppercase text-gray-600 tracking-[0.2em] mb-2">PRACTICE SENTENCES ({currentSentenceIndex + 1}/5)</p>
               {word.sentences.map((s, i) => (
                 <button 
                    key={i}
                    onClick={() => { setCurrentSentenceIndex(i); speak(s); }}
                    className={`p-6 rounded-3xl border transition-all text-left flex items-start gap-4 ${i === currentSentenceIndex ? 'bg-primary/10 border-primary shadow-lg' : 'bg-white/5 border-white/5 opacity-40'}`}
                 >
                    <span className="material-symbols-outlined text-primary mt-1">play_circle</span>
                    <p className="text-lg font-medium leading-tight">{s}</p>
                 </button>
               ))}
            </div>

            <div className="flex gap-4">
              <button 
                disabled={currentSentenceIndex === 0}
                onClick={() => setCurrentSentenceIndex(prev => prev - 1)}
                className="size-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center disabled:opacity-20"
              >
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <button 
                onClick={() => {
                  if (currentSentenceIndex < 4) setCurrentSentenceIndex(prev => prev + 1);
                  else handleNext();
                }}
                className="flex-1 py-5 bg-primary rounded-2xl font-black text-xl flex items-center justify-center gap-2"
              >
                {currentSentenceIndex < 4 ? '다음 문장' : '다음 단어로'}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Hero Mini Stats Panel */}
      <div className="mt-8 flex items-center justify-between bg-black/40 p-5 rounded-3xl border border-white/10">
        <div className="flex items-center gap-4">
          <div className="relative">
            {/* 현재 진화 단계 이미지 표시 로직 추가 필요하나, 여기서는 학습 인덱스에 따라 임시 처리하거나 정적 표시 */}
            <img src={character.evolutionImages[0]} className="size-12 rounded-xl object-cover ring-2 ring-primary/30" alt="Hero" />
            <div className="absolute -top-2 -right-2 bg-primary text-[8px] font-black px-1.5 rounded-full border border-background-dark">Lv.1</div>
          </div>
          <div>
            <p className="text-[9px] font-black text-primary uppercase tracking-widest">Training Mode</p>
            <p className="text-sm font-bold truncate w-32">{character.name}</p>
          </div>
        </div>
        <div className="text-right">
           <p className="text-[10px] font-bold text-gray-500 uppercase">Combo</p>
           <p className="text-xl font-black text-yellow-400 italic">x{currentIndex + 1}</p>
        </div>
      </div>
    </div>
  );
}
