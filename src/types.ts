export type TabType = 'presentation' | 'mosque-explorer' | 'stories' | 'games' | 'ask-guide' | 'certificate';

export type SubjectTheme = 'prophets' | 'mosques' | 'all';

export interface SlideItem {
  id: string;
  unit: 'prophets' | 'mosques';
  title: string;
  subtitle: string;
  summary: string;
  bulletPoints: string[];
  keyTerms: { term: string; definition: string; iconName?: string }[];
  interactiveQuestion?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  classroomTip?: string; // Öğretmenler ve sınıf içi tartışma için soru/etkinlik
  badgeEarned?: string;
  visualType: 'prophet_attributes' | 'holy_books' | 'mosque_interior' | 'mosque_exterior' | 'kulliye' | 'prophet_concept' | 'community_spirit';
}

export interface MosquePart {
  id: string;
  name: string;
  location: 'interior' | 'exterior' | 'kulliye';
  shortDesc: string;
  detailedDesc: string;
  purpose: string;
  funFact: string;
  coordinates: { x: number; y: number }; // Percentage for interactive map
  icon: string;
  audioText: string;
}

export interface ProphetStory {
  id: string;
  prophetName: string;
  title: string;
  theme: string;
  periodOrLocation: string;
  summary: string;
  chapters: {
    title: string;
    content: string;
    illustrationTheme: string;
    keyMoral: string;
  }[];
  lifeLessons: string[];
  quranVerse?: {
    surah: string;
    text: string;
    meaning: string;
  };
  badge: string;
}

export interface ProphetTrait {
  name: string;
  arabicName: string;
  meaning: string;
  exampleStory: string;
  iconName: string;
  color: string;
}

export interface HolyBookInfo {
  bookName: string;
  prophet: string;
  meaning: string;
  type: 'kitap' | 'suhuf';
  pagesOrInfo: string;
}

export interface QuizQuestion {
  id: string;
  category: 'prophets' | 'mosques';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hint: string;
}

export interface StudentProgress {
  slidesViewed: string[];
  mosquePartsDiscovered: string[];
  storiesRead: string[];
  quizHighScore: number;
  gamesCompleted: string[];
  badges: string[];
  studentName: string;
}
