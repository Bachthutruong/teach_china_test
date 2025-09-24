import type { User, VocabularyWord, TestQuestion, Report, ProficiencyQuestion } from './types';

export const mockUser: User = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/avatar1/100/100',
  level: 2,
  xp: 150,
  coins: 320,
};

export const mockVocabulary: VocabularyWord[] = [
  {
    id: 'vocab1',
    word: '你好',
    pinyin: 'nǐ hǎo',
    partOfSpeech: 'Interjection',
    meaning: 'Hello',
    synonyms: ['您好'],
    antonyms: [],
    exampleSentences: ['你好，你叫什么名字？ (Nǐ hǎo, nǐ jiào shénme míngzì?) - Hello, what is your name?'],
    audioUrl: '/audio/nihao.mp3',
    level: 1,
    topics: ['greetings', 'basics'],
    questions: [
      { id: 'q1', question: 'What does "你好" mean?', options: ['Goodbye', 'Hello', 'Thank you', 'Sorry'], correctAnswer: 'Hello' },
      { id: 'q2', question: 'Which pinyin is correct for 你好?', options: ['nǐ hǎo', 'wǒ hǎo', 'tā hǎo', 'nǐn hǎo'], correctAnswer: 'nǐ hǎo' },
    ],
  },
  {
    id: 'vocab2',
    word: '谢谢',
    pinyin: 'xièxie',
    partOfSpeech: 'Verb',
    meaning: 'Thank you',
    synonyms: ['感谢'],
    antonyms: [],
    exampleSentences: ['谢谢你的帮助。 (Xièxie nǐ de bāngzhù.) - Thank you for your help.'],
    audioUrl: '/audio/xiexie.mp3',
    level: 1,
    topics: ['politeness', 'basics'],
    questions: [
      { id: 'q3', question: 'How do you say "Thank you" in Mandarin?', options: ['你好', '再见', '谢谢', '不客气'], correctAnswer: '谢谢' },
    ],
  },
    {
    id: 'vocab3',
    word: '再见',
    pinyin: 'zàijiàn',
    partOfSpeech: 'Interjection',
    meaning: 'Goodbye',
    synonyms: [],
    antonyms: [],
    exampleSentences: ['我们明天见，再见！ (Wǒmen míngtiān jiàn, zàijiàn!) - We\'ll see each other tomorrow, goodbye!'],
    audioUrl: '/audio/zaijian.mp3',
    level: 1,
    topics: ['greetings', 'basics'],
    questions: [
      { id: 'q4', question: 'What is "再见" in English?', options: ['Hello', 'Goodbye', 'Good morning', 'Good night'], correctAnswer: 'Goodbye' },
    ],
  },
  {
    id: 'vocab4',
    word: '爱',
    pinyin: 'ài',
    partOfSpeech: 'Verb/Noun',
    meaning: 'Love',
    synonyms: ['喜欢'],
    antonyms: ['恨'],
    exampleSentences: ['我爱你。 (Wǒ ài nǐ.) - I love you.'],
    audioUrl: '/audio/ai.mp3',
    level: 2,
    topics: ['emotions', 'relationships'],
    questions: [
      { id: 'q5', question: 'The word "爱" (ài) means...?', options: ['Hate', 'Like', 'Love', 'Need'], correctAnswer: 'Love' },
      { id: 'q6', question: 'What is the opposite of "爱" (ài)?', options: ['喜欢', '恨', '想', '要'], correctAnswer: '恨' },
    ],
  },
];

export const mockTestQuestions: TestQuestion[] = [
  // Level 1
  { id: 'test1', level: 1, type: 'multiple-choice', question: 'Which character means "person"?', options: ['人', '大', '天', '口'], correctAnswer: '人', explanation: '人 (rén) is the character for person.' },
  { id: 'test2', level: 1, type: 'multiple-choice', question: 'Complete the phrase: 你好__ (nǐ hǎo __)', options: ['吗', '呢', '吧', '啊'], correctAnswer: '吗', explanation: '吗 (ma) is a particle used at the end of a sentence to form a yes/no question.' },
  // Level 2
  { id: 'test3', level: 2, type: 'multiple-choice', question: 'What is the measure word for books?', options: ['个', '本', '只', '条'], correctAnswer: '本', explanation: '本 (běn) is the measure word for books and other bound items.' },
  // ... add more questions for different levels and types
];

export const mockProficiencyQuestions: Record<'A' | 'B' | 'C', ProficiencyQuestion[]> = {
    A: [
        { id: 'pa1', level: 'A', question: 'Which is "I" or "me"?', options: ['我', '你', '他'], correctAnswer: '我' },
        { id: 'pa2', level: 'A', question: 'What is 2 + 3?', options: ['四', '五', '六'], correctAnswer: '五' },
        { id: 'pa3', level: 'A', question: 'How do you say "good"?', options: ['好', '坏', '忙'], correctAnswer: '好' },
    ],
    B: [
        { id: 'pb1', level: 'B', question: 'What is the word for "computer"?', options: ['电视', '手机', '电脑'], correctAnswer: '电脑' },
        { id: 'pb2', level: 'B', question: 'Which means "to study"?', options: ['工作', '学习', '休息'], correctAnswer: '学习' },
        { id: 'pb3', level: 'B', question: 'Choose the correct measure word for a shirt: 一__衣服', options: ['件', '个', '本'], correctAnswer: '件' },
    ],
    C: [
        { id: 'pc1', level: 'C', question: 'What does the idiom "画蛇添足" (huàshétiānzú) mean?', options: ['To paint a snake and add feet', 'To do something superfluous', 'To be very talented'], correctAnswer: 'To do something superfluous' },
        { id: 'pc2', level: 'C', question: 'Which of the following is a formal way to say "you"?', options: ['你', '您', '你们'], correctAnswer: '您' },
        { id: 'pc3', level: 'C', question: 'What is the primary meaning of "经济"?', options: ['Politics', 'Culture', 'Economy'], correctAnswer: 'Economy' },
    ]
};

export const mockReports: Report[] = [
  { id: 'rep1', type: 'Vocabulary', itemId: 'vocab1', itemContent: '你好', reason: 'Incorrect Pinyin', description: 'The tone should be a rising tone on "hǎo".', status: 'Approved', date: '2023-10-26' },
  { id: 'rep2', type: 'Test Question', itemId: 'test1', itemContent: 'Which character means "person"?', reason: 'Typo in question', description: 'There is a typo in the explanation text.', status: 'Pending', date: '2023-10-27' },
  { id: 'rep3', type: 'Vocabulary', itemId: 'vocab2', itemContent: '谢谢', reason: 'Other', description: 'The example sentence could be better.', status: 'Rejected', date: '2023-10-25' },
];
