"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockProficiencyQuestions } from '@/lib/mock-data';
import { proficiencyTestGuidance } from '@/ai/flows/proficiency-test-guidance';
import { ProficiencyResult } from './proficiency-result';
import { Loader2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type TestState = 'idle' | 'testing' | 'submitting' | 'finished';
type Question = { id: string; level: 'A' | 'B' | 'C'; question: string; options: string[]; correctAnswer: string; };

export function ProficiencyTestClient() {
  const [testState, setTestState] = useState<TestState>('idle');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [resultLevel, setResultLevel] = useState<string | null>(null);
  const { toast } = useToast();

  const startTest = () => {
    // Initial set of questions as per user request
    const initialQuestions = [
      ...mockProficiencyQuestions.A.slice(0, 2),
      ...mockProficiencyQuestions.B.slice(0, 3),
      ...mockProficiencyQuestions.C.slice(0, 3),
    ];
    setQuestions(initialQuestions);
    setAnswers({});
    setResultLevel(null);
    setTestState('testing');
  };

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = async () => {
    setTestState('submitting');
    
    let correctAnswers = 0;
    for (const q of questions) {
      if (answers[q.id] === q.correctAnswer) {
        correctAnswers++;
      }
    }

    try {
      // We will call the AI with the overall results of the current batch.
      // We'll use the level of the highest-level question in the batch as the 'level' input.
      const guidance = await proficiencyTestGuidance({
        level: 'C', // Using the highest level from initial batch
        correctAnswers: correctAnswers,
        question: "Batch of 8 initial questions.",
        answer: `${correctAnswers} / 8 correct.`
      });

      if (guidance.suggestedLevel) {
        setResultLevel(guidance.suggestedLevel);
        setTestState('finished');
      } else {
        // This part would be expanded based on more complex AI responses
        // to provide the next set of questions. For this demo, we'll just finish.
        toast({ title: "More granular test needed", description: "AI would provide next questions here. Finishing test for demo." });
        setResultLevel('A1'); // Default for demo
        setTestState('finished');
      }
    } catch (error) {
      console.error("Error getting test guidance:", error);
      toast({ title: "Error", description: "Could not get guidance from AI. Please try again.", variant: 'destructive' });
      setTestState('testing');
    }
  };

  if (testState === 'idle') {
    return (
      <Card className="text-center">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Ready to Find Your Level?</CardTitle>
          <CardDescription>This test costs 50 Coins to attempt.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-6">The test consists of multiple stages. Answer to the best of your ability. Your results will help us tailor your learning path.</p>
          <Button size="lg" onClick={startTest}>
            <Sparkles className="mr-2 h-4 w-4" />
            Start Proficiency Test
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (testState === 'finished' && resultLevel) {
    return <ProficiencyResult level={resultLevel} onRestart={startTest} />;
  }

  return (
    <div className="space-y-6">
      {questions.map((q, index) => (
        <Card key={q.id}>
          <CardHeader>
            <CardTitle>Question {index + 1}</CardTitle>
            <CardDescription>{q.question}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {q.options.map(option => (
              <Button
                key={option}
                variant="outline"
                className={cn(
                  'w-full justify-start h-auto py-3',
                  answers[q.id] === option && 'bg-accent/30 border-accent ring-2 ring-accent'
                )}
                onClick={() => handleAnswerChange(q.id, option)}
              >
                {option}
              </Button>
            ))}
          </CardContent>
        </Card>
      ))}
      <Button 
        size="lg" 
        className="w-full"
        onClick={handleSubmit} 
        disabled={Object.keys(answers).length !== questions.length || testState === 'submitting'}
      >
        {testState === 'submitting' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {testState === 'submitting' ? 'Evaluating...' : 'Submit Answers'}
      </Button>
    </div>
  );
}
