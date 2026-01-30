
import { Character, Word } from './types';

export const CHARACTERS: Character[] = [
  {
    id: 'ignis',
    name: '이그니스 (Ignis)',
    title: '염룡기사 단장',
    element: 'Fire',
    color: '#ec131e',
    description: '용암처럼 흐르는 대검과 거대한 화염 날개를 가진 파워형 영웅. 뜨거운 열정으로 단어를 정복합니다.',
    specialization: '고속 어휘 훈련 및 연속 공격 특화',
    stats: { strength: 98, intelligence: 85, agility: 75 },
    evolutionImages: [
      'https://images.unsplash.com/photo-1552072805-2a9039d00e57?q=80&w=400', // Lv1: 수련생
      'https://images.unsplash.com/photo-1590189182193-1fd44f2b4048?q=80&w=400', // Lv2: 기사
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400', // Lv3: 화염기사
      'https://images.unsplash.com/photo-1615678815958-5d11cc646d34?q=80&w=400', // Lv4: 각성
      'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?q=80&w=1200'  // Lv5: 최종 (제공 이미지 컨셉)
    ]
  },
  {
    id: 'stella',
    name: '스텔라 (Stella)',
    title: '차원의 대현자',
    element: 'Star',
    color: '#3713ec',
    description: '우주의 지혜를 담은 로브와 마법 구체를 다루는 마법사. 언어의 질서를 꿰뚫어 보고 문장을 재구성합니다.',
    specialization: '문장 완성 및 문법 분석 특화',
    stats: { strength: 65, intelligence: 99, agility: 80 },
    evolutionImages: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400',
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=400',
      'https://images.unsplash.com/photo-1464802686167-b939a674ca91?q=80&w=400',
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200' // Lv5: 최종 (제공 이미지 컨셉)
    ]
  },
  {
    id: 'volt',
    name: '볼트 (Volt)',
    title: '번개의 전령',
    element: 'Lightning',
    color: '#facc15',
    description: '전기처럼 빠른 몸놀림의 사이버 닌자. 고속 타이핑과 순발력으로 단어의 틈을 파고듭니다.',
    specialization: '고속 타이핑 및 순발력 특화',
    stats: { strength: 75, intelligence: 80, agility: 99 },
    evolutionImages: [
      'https://images.unsplash.com/photo-1506704906740-c477427c9f7d?q=80&w=400',
      'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=400',
      'https://images.unsplash.com/photo-1473163928189-3f40ddc749bd?q=80&w=400',
      'https://images.unsplash.com/photo-1542641728-6ca359b085f4?q=80&w=400',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200' // Lv5: 최종 (제공 이미지 컨셉)
    ]
  },
  {
    id: 'aria',
    name: '아리아 (Aria)',
    title: '바람의 가희',
    element: 'Wind',
    color: '#13ec25',
    description: '자연의 정령과 소통하며 바람의 노래로 단어의 의미를 전달합니다. 청취와 발음 분석 능력이 탁월합니다.',
    specialization: '청취 및 발음 분석 특화',
    stats: { strength: 60, intelligence: 90, agility: 90 },
    evolutionImages: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=400',
      'https://images.unsplash.com/photo-1501854140801-50d01674aa3e?q=80&w=400',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=400',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=400',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200' // Lv5: 최종 (제공 이미지 컨셉)
    ]
  }
];

export const REGIONS = [
  { id: 'forest', name: '영원의 숲 (Forest)', range: [1, 10] },
  { id: 'desert', name: '타오르는 사막 (Desert)', range: [11, 20] },
  { id: 'ocean', name: '심연의 바다 (Ocean)', range: [21, 30] },
  { id: 'mountain', name: '폭풍의 산맥 (Mountain)', range: [31, 40] },
  { id: 'castle', name: '어둠의 성채 (Castle)', range: [41, 50] },
  { id: 'void', name: '공허의 균열 (Void)', range: [51, 60] },
];

export const SAMPLE_VOCAB: Record<number, Word[]> = {
  1: [
    { id: 'w1', term: 'Abandon', meaning: '버리다, 포기하다', sentences: ['He had to abandon his car in the snow.', 'They abandoned the project due to lack of funds.'] },
    { id: 'w2', term: 'Ability', meaning: '능력, 재능', sentences: ['She has the ability to speak three languages.', 'He showed a natural ability for music.'] },
    { id: 'w3', term: 'Abroad', meaning: '해외에, 외국으로', sentences: ['I would like to study abroad next year.', 'They often go abroad on vacation.'] },
    { id: 'w4', term: 'Absence', meaning: '결석, 부재', sentences: ['His absence from the meeting was noticed.', 'The plant died in the absence of water.'] },
    { id: 'w5', term: 'Absolute', meaning: '절대적인, 완전한', sentences: ['The king had absolute power.', 'You must tell the absolute truth.'] },
    { id: 'w6', term: 'Absorb', meaning: '흡수하다', sentences: ['Plants absorb carbon dioxide.', 'The sponge absorbed the spilled milk.'] },
    { id: 'w7', term: 'Academic', meaning: '학업의, 학교의', sentences: ['Her academic record is excellent.', 'The school has high academic standards.'] },
    { id: 'w8', term: 'Accept', meaning: '받아들이다, 수락하다', sentences: ['Please accept my apologies.', 'I accept your offer.'] },
    { id: 'w9', term: 'Access', meaning: '접근, 입장', sentences: ['Students need a password to access the internet.', 'The building has disabled access.'] },
    { id: 'w10', term: 'Accident', meaning: '사고, 우연', sentences: ['He was injured in a car accident.', 'It was no accident that we met.'] },
    { id: 'w11', term: 'Accompany', meaning: '동반하다, 함께 가다', sentences: ['His wife accompanied him on the trip.', 'Children must be accompanied by an adult.'] },
    { id: 'w12', term: 'Accomplish', meaning: '성취하다, 해내다', sentences: ['You can accomplish anything if you try.', 'They accomplished the mission successfully.'] },
    { id: 'w13', term: 'According', meaning: '~에 따르면', sentences: ['According to the news, it will rain tomorrow.', 'He acted according to the rules.'] },
    { id: 'w14', term: 'Account', meaning: '계좌, 설명', sentences: ['I need to open a bank account.', 'She gave a full account of the incident.'] },
    { id: 'w15', term: 'Accurate', meaning: '정확한', sentences: ['The report was accurate and detailed.', 'This map is not very accurate.'] },
    { id: 'w16', term: 'Accuse', meaning: '비난하다, 고발하다', sentences: ['He was accused of lying.', 'She accused him of breaking the vase.'] },
    { id: 'w17', term: 'Achieve', meaning: '달성하다, 성취하다', sentences: ['She worked hard to achieve her goal.', 'He achieved great fame as a writer.'] },
    { id: 'w18', term: 'Acknowledge', meaning: '인정하다, 승인하다', sentences: ['He acknowledged his mistake.', 'They acknowledged the receipt of the letter.'] },
    { id: 'w19', term: 'Acquire', meaning: '습득하다, 얻다', sentences: ['She acquired a new language quickly.', 'They acquired the company for a high price.'] },
    { id: 'w20', term: 'Action', meaning: '행동, 활동', sentences: ['We need to take immediate action.', 'The movie is full of action.'] }
  ]
};
