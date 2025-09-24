export type User = {
  name: string;
  email: string;
  avatarUrl: string;
  level: number;
  xp: number;
  coins: number;
};

export type VocabularyWord = {
  id: string;
  word: string;
  pinyin: string;
  partOfSpeech: string;
  meaning: string;
  synonyms: string[];
  antonyms: string[];
  exampleSentences: string[];
  audioUrl: string;
  level: number;
  topics: string[];
  questions: VocabQuestion[];
};

export type VocabQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
};

export type ProficiencyQuestion = {
    id: string;
    level: 'A' | 'B' | 'C';
    question: string;
    options: string[];
    correctAnswer: string;
}

export type TestQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  level: number;
  type: 'multiple-choice' | 'fill-in-the-blank' | 'reading-comprehension' | 'ordering';
};

export type Report = {
  id: string;
  type: 'Vocabulary' | 'Test Question';
  itemId: string;
  itemContent: string;
  reason: string;
  description?: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  date: string;
};
