
import React, { useState } from 'react';
import { CHARACTERS, REGIONS, SAMPLE_VOCAB } from './constants';
import { CharacterId, UserProgress, LearningMode, DayData } from './types';

// Screens
import Landing from './screens/Landing';
import CharacterSelection from './screens/CharacterSelection';
import WorldMap from './screens/WorldMap';
import DayDashboard from './screens/DayDashboard';
import LearningModule from './screens/LearningModule';
import BossRaid from './screens/BossRaid';
import ResultScreen from './screens/ResultScreen';
import Profile from './screens/Profile';

const INITIAL_PROGRESS: UserProgress = {
  selectedCharacterId: null,
  nickname: '',
  totalXp: 0,
  completedDays: [],
  gold: 0,
  unlockedSkins: []
};

export default function App() {
  const [screen, setScreen] = useState<'landing' | 'character_select' | 'map' | 'day_view' | 'learning' | 'raid' | 'result' | 'profile'>('landing');
  const [progress, setProgress] = useState<UserProgress>(INITIAL_PROGRESS);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [learningMode, setLearningMode] = useState<LearningMode | null>(null);
  const [lastSessionResult, setLastSessionResult] = useState<{score: number; rank: string; xpGained: number; goldGained: number} | null>(null);

  const handleStartQuest = (nickname: string) => {
    setProgress(prev => ({ ...prev, nickname }));
    setScreen('character_select');
  };

  const handleCharacterSelect = (charId: CharacterId) => {
    setProgress(prev => ({ ...prev, selectedCharacterId: charId }));
    setScreen('map');
  };

  const handleDaySelect = (day: number) => {
    setSelectedDay(day);
    setScreen('day_view');
  };

  const handleStartLearning = (mode: LearningMode) => {
    if (mode === LearningMode.BOSS_RAID) {
      setScreen('raid');
    } else {
      setLearningMode(mode);
      setScreen('learning');
    }
  };

  const handleSessionComplete = (score: number, xp: number, gold: number) => {
    const rank = score > 90 ? 'S' : score > 70 ? 'A' : score > 50 ? 'B' : 'C';
    setLastSessionResult({ score, rank, xpGained: xp, goldGained: gold });
    
    setProgress(prev => {
      const newXp = prev.totalXp + xp;
      const newGold = prev.gold + gold;
      let newCompleted = prev.completedDays;
      if (selectedDay && !prev.completedDays.includes(selectedDay)) {
        newCompleted = [...prev.completedDays, selectedDay];
      }
      return { ...prev, totalXp: newXp, gold: newGold, completedDays: newCompleted };
    });
    
    setScreen('result');
  };

  const activeCharacter = CHARACTERS.find(c => c.id === progress.selectedCharacterId) || CHARACTERS[0];
  const activeDayData: DayData = {
    day: selectedDay || 1,
    title: `Day ${selectedDay || 1} Journey`,
    words: SAMPLE_VOCAB[selectedDay || 1] || SAMPLE_VOCAB[1]
  };

  return (
    <div className="w-full h-screen bg-background-dark text-white font-sans overflow-hidden flex flex-col items-center justify-center">
      <div className="w-full max-w-[480px] h-full relative overflow-hidden bg-background-dark border-x border-white/5 shadow-2xl">
        {screen === 'landing' && (
          <Landing onStart={handleStartQuest} />
        )}

        {screen === 'character_select' && (
          <CharacterSelection 
            nickname={progress.nickname} 
            onComplete={handleCharacterSelect} 
          />
        )}
        
        {screen === 'map' && (
          <WorldMap 
            progress={progress} 
            onDaySelect={handleDaySelect} 
            onProfileClick={() => setScreen('profile')} 
          />
        )}

        {screen === 'day_view' && selectedDay && (
          <DayDashboard 
            day={selectedDay} 
            onBack={() => setScreen('map')} 
            onStartLearning={handleStartLearning}
          />
        )}

        {screen === 'learning' && learningMode && (
          <LearningModule 
            mode={learningMode} 
            dayData={activeDayData}
            character={activeCharacter}
            onComplete={(score) => handleSessionComplete(score, 50, 100)}
            onBack={() => setScreen('day_view')}
          />
        )}

        {screen === 'raid' && (
          <BossRaid 
            dayData={activeDayData}
            character={activeCharacter}
            onComplete={(score) => handleSessionComplete(score, 200, 500)}
            onBack={() => setScreen('day_view')}
          />
        )}

        {screen === 'result' && lastSessionResult && (
          <ResultScreen 
            result={lastSessionResult} 
            progress={progress}
            onContinue={() => setScreen('map')} 
          />
        )}

        {screen === 'profile' && (
          <Profile 
            progress={progress} 
            onBack={() => setScreen('map')} 
          />
        )}
      </div>
    </div>
  );
}
