"use client";

import { useState } from 'react';
import { TopicSelector } from '@/components/vocabulary/topic-selector';
import { WordCard } from '@/components/vocabulary/word-card';
import { WordQuiz } from '@/components/vocabulary/word-quiz';
import type { VocabularyWord } from '@/lib/types';
import { Button } from '../ui/button';
import { RotateCcw } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';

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
    setNeedsReview([]);
    setLearned([]);
    setLearningState('learning');
  };

  const currentWord = wordList[currentIndex];

  const advanceWord = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex < wordList.length) {
      setCurrentIndex(nextIndex);
    } else {
      setLearningState('finished');
    }
  };

  const handleWordKnown = () => {
    // A word isn't truly "learned" until the quiz is passed.
    // This action now triggers the quiz.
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
          onKnown={handleWordKnown}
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
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Session Complete!</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <p className="text-muted-foreground">You reviewed all the words in this set.</p>
            <div className="text-left">
                <p><span className="font-semibold">{learned.length}</span> words marked as learned.</p>
                <p><span className="font-semibold">{needsReview.length}</span> words marked for review.</p>
            </div>
            
            <Button onClick={handleReset} className="mt-6">
              <RotateCcw className="mr-2 h-4 w-4" />
              Start New Session
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
