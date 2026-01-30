
export type CharacterId = 'ignis' | 'stella' | 'volt' | 'aria';

export interface Character {
  id: CharacterId;
  name: string;
  title: string;
  element: string;
  color: string;
  description: string;
  specialization: string;
  stats: {
    strength: number;
    intelligence: number;
    agility: number;
  };
  evolutionImages: string[]; // [Lv1, Lv2, Lv3, Lv4, Lv5]
}

export interface Word {
  id: string;
  term: string;
  meaning: string;
  sentences: string[];
}

export interface DayData {
  day: number;
  title: string;
  words: Word[];
}

export interface UserProgress {
  selectedCharacterId: CharacterId | null;
  nickname: string;
  totalXp: number;
  completedDays: number[];
  gold: number;
  unlockedSkins: string[];
}

export enum LearningMode {
  OVERVIEW = 'overview',
  MEMORIZE = 'memorize',
  DICTATION = 'dictation',
  BLANK_FILL = 'blank_fill',
  SPELLING = 'spelling',
  SENTENCES = 'sentences',
  BOSS_RAID = 'boss_raid'
}
