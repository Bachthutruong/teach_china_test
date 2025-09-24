"use client";

import { useState, useMemo } from 'react';
import type { VocabularyWord } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type WordQuizProps = {
  word: VocabularyWord;
  onComplete: (isCorrect: boolean) => void;
};

export function WordQuiz({ word, onComplete }: WordQuizProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const question = useMemo(() => {
    // In a real app, you might have more complex logic to select a question.
    // If the word has questions, pick the first one.
    if (word.questions && word.questions.length > 0) {
      return word.questions[0];
    }
    // If not, create a fallback question based on the meaning.
    // This is a placeholder for demo purposes.
    return {
      id: `${word.id}-q-fallback`,
      question: `What is the meaning of "${word.word}"?`,
      options: [word.meaning, 'Incorrect Option 1', 'Incorrect Option 2', 'Incorrect Option 3'].sort(() => Math.random() - 0.5), // Shuffle options
      correctAnswer: word.meaning,
    };
  }, [word]);


  if (!question) {
    // If no questions are available at all, just mark as correct and move on.
    setTimeout(() => onComplete(true), 0);
    return null;
  }

  const isCorrect = selectedAnswer === question.correctAnswer;

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setSubmitted(true);

    const result = isCorrect;
    toast({
      title: result ? 'Correct!' : 'Not quite!',
      description: result ? `You earned +0.5 XP and +0.5 Coins.` : `The correct answer was "${question.correctAnswer}". This word was added to your review list.`,
      variant: result ? 'default' : 'destructive',
    });
    
    // Wait a bit before moving on so user can see result
    setTimeout(() => onComplete(result), 1500);
  };

  const getButtonClass = (option: string) => {
    if (!submitted) return 'justify-start';
    if (option === question.correctAnswer) return 'justify-start bg-green-500/20 border-green-500 hover:bg-green-500/30';
    if (option === selectedAnswer && option !== question.correctAnswer) return 'justify-start bg-destructive/20 border-destructive hover:bg-destructive/30';
    return 'justify-start';
  };

  return (
    <Card className="min-h-[350px] flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Quick Quiz!</CardTitle>
        <CardDescription>Let's check if you remember "{word.word}".</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <p className="font-semibold">{question.question}</p>
        <div className="grid grid-cols-1 gap-2">
          {question.options.map((option) => (
            <Button
              key={option}
              variant="outline"
              className={cn('h-auto py-3 whitespace-normal', getButtonClass(option), selectedAnswer === option && !submitted && 'border-primary ring-2 ring-primary')}
              onClick={() => !submitted && setSelectedAnswer(option)}
              disabled={submitted}
            >
              {option}
            </Button>
          ))}
        </div>
      </CardContent>
      <CardContent>
        <Button onClick={handleSubmit} disabled={!selectedAnswer || submitted} className="w-full">
          {submitted ? (isCorrect ? 'Correct!' : 'Incorrect') : 'Check Answer'}
        </Button>
      </CardContent>
    </Card>
  );
}
