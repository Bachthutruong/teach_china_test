"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockProficiencyQuestions } from '@/lib/mock-data';
import { proficiencyTestGuidance, ProficiencyTestGuidanceInput } from '@/ai/flows/proficiency-test-guidance';
import { ProficiencyResult } from './proficiency-result';
import { Loader2, Sparkles, Gem } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type TestState = 'idle' | 'testing' | 'submitting' | 'finished';
type Question = { id: string; level: 'A' | 'B' | 'C'; question: string; options: string[]; correctAnswer: string; };
type LevelGroup = 'A' | 'B' | 'C';

type ProficiencyTestClientProps = {
  cost: number;
  userCoins: number;
};

export function ProficiencyTestClient({ cost, userCoins }: ProficiencyTestClientProps) {
  const [testState, setTestState] = useState<TestState>('idle');
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [currentLevelGroup, setCurrentLevelGroup] = useState<LevelGroup>('A');
  const [resultLevel, setResultLevel] = useState<string | null>(null);
  const { toast } = useToast();

  const hasEnoughCoins = userCoins >= cost;

  const getQuestions = (level: LevelGroup, count: number): Question[] => {
    const pool = mockProficiencyQuestions[level];
    const shuffled = pool.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };
  
  const startTest = () => {
    if (!hasEnoughCoins) {
        toast({
            title: "Not enough coins",
            description: `You need ${cost} coins to start this test, but you only have ${userCoins}.`,
            variant: "destructive"
        });
        return;
    }
    // Initial batch of 8 questions as per requirements
    const initialQuestions = [
      ...getQuestions('A', 2),
      ...getQuestions('B', 3),
      ...getQuestions('C', 3),
    ];
    setCurrentQuestions(initialQuestions);
    setAnswers({});
    setResultLevel(null);
    setTotalAnswered(0);
    setTotalCorrect(0);
    setCurrentLevelGroup('C'); // Highest level in the initial batch
    setTestState('testing');
  };

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = async () => {
    setTestState('submitting');
    
    let correctInBatch = 0;
    for (const q of currentQuestions) {
      if (answers[q.id] === q.correctAnswer) {
        correctInBatch++;
      }
    }
    
    const newTotalCorrect = totalCorrect + correctInBatch;
    const newTotalAnswered = totalAnswered + currentQuestions.length;
    setTotalCorrect(newTotalCorrect);
    setTotalAnswered(newTotalAnswered);

    try {
      const guidanceInput: ProficiencyTestGuidanceInput = {
        totalQuestionsAnswered: newTotalAnswered,
        correctAnswers: correctInBatch,
        questionBatch: currentQuestions.map(q => q.question),
        currentLevelGroup: currentLevelGroup,
      };

      const guidance = await proficiencyTestGuidance(guidanceInput);

      if (guidance.suggestedLevel) {
        setResultLevel(guidance.suggestedLevel);
        setTestState('finished');
      } else if (guidance.nextBatchSize && guidance.nextLevelGroup) {
        const nextQuestions = getQuestions(guidance.nextLevelGroup, guidance.nextBatchSize);
        setCurrentQuestions(nextQuestions);
        setCurrentLevelGroup(guidance.nextLevelGroup);
        setAnswers({});
        setTestState('testing');
      } else {
        // Fallback in case AI gives an unexpected response
        toast({ title: "Test Complete", description: "Could not determine next step, ending test. Defaulting level.", variant: "destructive" });
        setResultLevel('A1'); // Default for demo
        setTestState('finished');
      }
    } catch (error) {
      console.error("Error getting test guidance:", error);
      toast({ title: "Error", description: "Could not get guidance from AI. Please try again.", variant: 'destructive' });
      setTestState('testing'); // Allow user to try submitting again
    }
  };

  if (testState === 'idle') {
    return (
      <Card className="text-center border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Ready to Find Your Level?</CardTitle>
          <CardDescription>This adaptive test will pinpoint your exact Mandarin proficiency.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center gap-2 text-2xl font-bold mb-6">
            <Gem className="h-6 w-6 text-sky-500" />
            <span>Cost: {cost} Coins</span>
          </div>
          <p className="mb-6 text-muted-foreground">The test consists of multiple stages. Answer to the best of your ability.</p>
          <Button size="lg" onClick={startTest} disabled={!hasEnoughCoins}>
            {hasEnoughCoins ? <><Sparkles className="mr-2 h-4 w-4" /> Start Proficiency Test</> : "Not Enough Coins"}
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
      {currentQuestions.map((q, index) => (
        <Card key={q.id}>
          <CardHeader>
            <CardTitle>Question {totalAnswered + index + 1}</CardTitle>
            <CardDescription className="text-lg pt-1">{q.question}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {q.options.map(option => (
              <Button
                key={option}
                variant="outline"
                className={cn(
                  'w-full justify-start h-auto py-3 text-left',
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
        disabled={Object.keys(answers).length !== currentQuestions.length || testState === 'submitting'}
      >
        {testState === 'submitting' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {testState === 'submitting' ? 'Evaluating...' : 'Submit Answers'}
      </Button>
    </div>
  );
}
