
import React from 'react';
import { LearningMode } from '../types';

interface Props {
  day: number;
  onBack: () => void;
  onStartLearning: (mode: LearningMode) => void;
}

export default function DayDashboard({ day, onBack, onStartLearning }: Props) {
  const modes = [
    { id: LearningMode.OVERVIEW, name: '단어장', icon: 'menu_book', desc: '오늘의 20단어 한눈에 보기', color: 'bg-blue-500' },
    { id: LearningMode.MEMORIZE, name: '스마트 암기', icon: 'auto_stories', desc: '보고 듣고 말하며 익히기', color: 'bg-primary' },
    { id: LearningMode.DICTATION, name: '받아쓰기', icon: 'hearing', desc: '원어민 발음을 듣고 적기', color: 'bg-orange-500' },
    { id: LearningMode.BLANK_FILL, name: '빈칸 채우기', icon: 'edit_square', desc: '문장에 어울리는 단어 찾기', color: 'bg-indigo-500' },
    { id: LearningMode.SPELLING, name: '철자 맞추기', icon: 'reorder', desc: '철자 배열로 어휘 완성', color: 'bg-cyan-500' },
    { id: LearningMode.SENTENCES, name: '문장 학습', icon: 'forum', desc: '단어 활용 5개 문장 연습', color: 'bg-emerald-500' },
    { id: LearningMode.BOSS_RAID, name: '보스 레이드', icon: 'skull', desc: '오늘 배운 내용 최종 테스트', color: 'bg-red-600', large: true },
  ];

  return (
    <div className="flex flex-col h-full bg-background-dark">
      <header className="p-4 flex items-center gap-4 bg-black/40 backdrop-blur-md">
        <button onClick={onBack} className="p-2 text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex flex-col">
          <h2 className="text-2xl font-black italic tracking-tighter">DAY {day} MISSION</h2>
          <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em]">Prep your weapons, Hero.</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-lg font-bold">임무 브리핑</h3>
            <p className="text-gray-400 text-sm mt-1">오늘 정복해야 할 목표 단어: 20개</p>
          </div>
          <div className="absolute right-[-20px] top-[-20px] opacity-10 rotate-12">
            <span className="material-symbols-outlined text-[120px]">assignment</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {modes.filter(m => !m.large).map(m => (
            <button
              key={m.id}
              onClick={() => onStartLearning(m.id)}
              className="flex flex-col items-start gap-3 bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-all active:scale-[0.98]"
            >
              <div className={`${m.color} size-10 rounded-xl flex items-center justify-center shadow-lg`}>
                <span className="material-symbols-outlined text-white">{m.icon}</span>
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm">{m.name}</h4>
                <p className="text-[10px] text-gray-500 leading-tight mt-1">{m.desc}</p>
              </div>
            </button>
          ))}
        </div>

        {modes.filter(m => m.large).map(m => (
          <button
            key={m.id}
            onClick={() => onStartLearning(m.id)}
            className="w-full group relative overflow-hidden rounded-2xl bg-red-600 p-6 flex items-center justify-between shadow-xl shadow-red-900/20 active:scale-[0.98] transition-transform"
          >
            <div className="relative z-10 flex flex-col items-start">
              <h4 className="text-2xl font-black uppercase tracking-tighter italic">{m.name}</h4>
              <p className="text-white/80 text-sm font-medium mt-1">{m.desc}</p>
            </div>
            <span className="material-symbols-outlined text-5xl relative z-10 group-hover:scale-125 transition-transform">{m.icon}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          </button>
        ))}
      </div>
    </div>
  );
}
