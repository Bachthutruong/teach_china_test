"use client";

import { useState } from 'react';
import type { VocabularyWord } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Volume2, AlertTriangle, ChevronsRight, BookCheck, Clock } from 'lucide-react';
import { ReportErrorDialog } from '@/components/common/report-error-dialog';

type WordCardProps = {
  word: VocabularyWord;
  onLearn: () => void;
  onReview: () => void;
  onSkip: () => void;
};

export function WordCard({ word, onLearn, onReview, onSkip }: WordCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const handleCardClick = () => {
    if (!isFlipped) {
      setIsFlipped(true);
    }
  };

  const playAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    // In a real app, you'd use the `word.audioUrl`
    // const audio = new Audio(word.audioUrl);
    // audio.play();
    console.log(`Playing audio for ${word.word}`);
  };

  return (
    <>
      <Card
        className="min-h-[350px] flex flex-col cursor-pointer transition-all duration-300 transform-gpu"
        onClick={handleCardClick}
      >
        <CardHeader className="relative">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-5xl font-headline tracking-wide">{word.word}</CardTitle>
              {isFlipped && (
                <CardDescription className="text-lg text-accent">{word.pinyin}</CardDescription>
              )}
            </div>
            {isFlipped && (
              <Button variant="ghost" size="icon" onClick={playAudio}>
                <Volume2 className="h-6 w-6" />
              </Button>
            )}
          </div>
          <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={(e) => { e.stopPropagation(); setIsReportOpen(true); }}>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </Button>
        </CardHeader>

        <CardContent className="flex-grow flex items-center justify-center">
          {isFlipped ? (
            <div className="text-left w-full space-y-4 animate-in fade-in duration-500">
              <p className="text-2xl font-semibold text-primary">{word.meaning}</p>
              <p><span className="font-semibold text-muted-foreground">Part of Speech:</span> {word.partOfSpeech}</p>
              <div>
                <p className="font-semibold text-muted-foreground">Example:</p>
                <p className="italic">{word.exampleSentences[0]}</p>
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground">
              <p>What does this word mean?</p>
              <p className="text-sm">(Click to reveal)</p>
            </div>
          )}
        </CardContent>

        {isFlipped && (
          <CardFooter className="grid grid-cols-3 gap-2">
            <Button variant="outline" onClick={(e) => { e.stopPropagation(); onReview(); }}>
              <Clock className="mr-2 h-4 w-4" />
              Review Later
            </Button>
            <Button variant="outline" onClick={(e) => { e.stopPropagation(); onSkip(); }}>
              Skip
              <ChevronsRight className="ml-2 h-4 w-4" />
            </Button>
            <Button onClick={(e) => { e.stopPropagation(); onLearn(); }}>
              <BookCheck className="mr-2 h-4 w-4" />
              I Know It!
            </Button>
          </CardFooter>
        )}
      </Card>
      <ReportErrorDialog 
        isOpen={isReportOpen} 
        setIsOpen={setIsReportOpen}
        itemType="Vocabulary"
        itemId={word.id}
        itemContent={word.word}
      />
    </>
  );
}
