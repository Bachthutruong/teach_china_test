"use client";

import { useState } from 'react';
import type { VocabularyWord } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Volume2, AlertTriangle, ChevronsRight, BookCheck, Clock } from 'lucide-react';
import { ReportErrorDialog } from '@/components/common/report-error-dialog';

type WordCardProps = {
  word: VocabularyWord;
  onKnown: () => void;
  onReview: () => void;
  onSkip: () => void;
};

export function WordCard({ word, onKnown, onReview, onSkip }: WordCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const handleCardClick = (e: React.MouseEvent) => {
    // Prevent buttons in footer from triggering flip
    if (e.target !== e.currentTarget && (e.target as HTMLElement).closest('button')) {
      return;
    }
    if (!isFlipped) {
      setIsFlipped(true);
    }
  };

  // Reset flip state when word changes
  useState(() => {
    setIsFlipped(false);
  });


  const playAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    // In a real app, you'd use the `word.audioUrl`
    // const audio = new Audio(word.audioUrl);
    // audio.play();
    console.log(`Playing audio for ${word.word}`);
  };

  const handleActionClick = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    setIsFlipped(false); // Reset card for next word
    setTimeout(action, 200); // Allow flip animation to start
  }

  return (
    <>
      <Card
        className="min-h-[350px] flex flex-col cursor-pointer transition-all duration-300"
        onClick={handleCardClick}
      >
        <CardHeader className="relative pb-2">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-5xl font-headline tracking-wide">{word.word}</CardTitle>
              {isFlipped && (
                <CardDescription className="text-lg text-accent animate-in fade-in duration-500">{word.pinyin}</CardDescription>
              )}
            </div>
            {isFlipped && (
              <Button variant="ghost" size="icon" onClick={playAudio} className="animate-in fade-in duration-500">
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
          <CardFooter className="grid grid-cols-3 gap-2 animate-in fade-in duration-500">
            <Button variant="outline" onClick={(e) => handleActionClick(e, onReview)}>
              <Clock className="mr-2 h-4 w-4" />
              Review Later
            </Button>
            <Button variant="outline" onClick={(e) => handleActionClick(e, onSkip)}>
              Skip
              <ChevronsRight className="ml-2 h-4 w-4" />
            </Button>
            <Button onClick={(e) => handleActionClick(e, onKnown)}>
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
