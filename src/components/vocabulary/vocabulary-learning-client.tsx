// Note: The AI flow integration is mocked. A real implementation would require error handling and loading states.
"use client";

import { useState } from 'react';
import { TopicSelector } from '@/components/vocabulary/topic-selector';
import { WordCard } from '@/components/vocabulary/word-card';
import { WordQuiz } from '@/components/vocabulary/word-quiz';
import type { VocabularyWord } from '@/lib/types';
import { mockVocabulary } from '@/lib/mock-data';
import { Button } from '../ui/button';
import { RotateCcw } from 'lucide-react';

type LearningState = 'selecting' | 'learning' | 'quizzing' | 'finished';

export function VocabularyLearningClient() {
  const [learningState, setLearningState] = useState<LearningState>('selecting');
  const [wordList, setWordList] = useState<VocabularyWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [needsReview, setNeedsReview] = useState<VocabularyWord[]>([]);
  const [learned, setLearned] = useState<VocabularyWord[]>([]);

  const handleTopicSelect = async (words: VocabularyWord[]) => {
    setWordList(words);
    setCurrentIndex(0);
    setLearningState('learning');
  };

  const currentWord = wordList[currentIndex];

  const advanceWord = () => {
    if (currentIndex < wordList.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setLearningState('finished');
    }
  };

  const handleWordLearned = () => {
    setLearningState('quizzing');
  };

  const handleWordReview = () => {
    if (currentWord) {
      setNeedsReview(prev => [...prev, currentWord]);
    }
    advanceWord();
  };

  const handleWordSkipped = () => {
    advanceWord();
  };

  const handleQuizComplete = (isCorrect: boolean) => {
    if (currentWord) {
      if (isCorrect) {
        setLearned(prev => [...prev, currentWord]);
      } else {
        setNeedsReview(prev => [...prev, currentWord]);
      }
    }
    setLearningState('learning');
    advanceWord();
  };

  const handleReset = () => {
    setLearningState('selecting');
    setWordList([]);
    setCurrentIndex(0);
    setNeedsReview([]);
    setLearned([]);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {learningState === 'selecting' && (
        <TopicSelector onSelect={handleTopicSelect} />
      )}

      {learningState === 'learning' && currentWord && (
        <WordCard
          key={currentWord.id}
          word={currentWord}
          onLearn={handleWordLearned}
          onReview={handleWordReview}
          onSkip={handleWordSkipped}
        />
      )}

      {learningState === 'quizzing' && currentWord && (
        <WordQuiz
          key={`${currentWord.id}-quiz`}
          word={currentWord}
          onComplete={handleQuizComplete}
        />
      )}

      {learningState === 'finished' && (
        <div className="text-center p-8 border rounded-lg bg-card flex flex-col items-center">
          <h2 className="text-2xl font-headline font-semibold mb-4">Session Complete!</h2>
          <p className="text-muted-foreground">You reviewed all the words in this set.</p>
          <p>Learned: {learned.length}</p>
          <p>Needs Review: {needsReview.length}</p>
          <Button onClick={handleReset} className="mt-6">
            <RotateCcw className="mr-2 h-4 w-4" />
            Start New Session
          </Button>
        </div>
      )}
    </div>
  );
}
