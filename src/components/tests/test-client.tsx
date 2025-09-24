"use client";

import { useState } from "react";
import type { TestQuestion } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { TestResult } from "@/components/tests/test-result";
import { ReportErrorDialog } from "../common/report-error-dialog";

type TestClientProps = {
  questions: TestQuestion[];
  level: number;
};

export function TestClient({ questions, level }: TestClientProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswerSelect = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const goToNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Finish test
      let finalScore = 0;
      for(const q of questions) {
        if(answers[q.id] === q.correctAnswer) {
          finalScore++;
        }
      }
      setScore(finalScore);
      setIsFinished(true);
    }
  };

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };
  
  const restartTest = () => {
    setIsFinished(false);
    setScore(0);
    setAnswers({});
    setCurrentQuestionIndex(0);
  }

  if (isFinished) {
    return <TestResult score={score} total={questions.length} xpGained={score * 2} coinsGained={score * 2} onRestart={restartTest} level={level} />;
  }
  
  return (
    <>
    <div className="space-y-6">
       <Progress value={progress} className="h-2" />
      <Card>
        <CardHeader className="relative">
          <CardTitle>Question {currentQuestionIndex + 1} of {questions.length}</CardTitle>
          <CardDescription className="text-lg pt-2">{currentQuestion.question}</CardDescription>
           <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => setIsReportOpen(true)}>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-2">
          {currentQuestion.options.map(option => (
            <Button
              key={option}
              variant="outline"
              className={cn(
                'w-full justify-start h-auto py-3 text-base',
                answers[currentQuestion.id] === option && 'bg-accent/30 border-accent ring-2 ring-accent'
              )}
              onClick={() => handleAnswerSelect(currentQuestion.id, option)}
            >
              {option}
            </Button>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={goToPrevious} disabled={currentQuestionIndex === 0}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Previous
        </Button>
        <Button onClick={goToNext} disabled={!answers[currentQuestion.id]}>
            {currentQuestionIndex === questions.length - 1 ? 'Finish Test' : 'Next'}
            <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
     <ReportErrorDialog 
        isOpen={isReportOpen} 
        setIsOpen={setIsReportOpen}
        itemType="Test Question"
        itemId={currentQuestion.id}
        itemContent={currentQuestion.question}
      />
    </>
  );
}
