import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockTestQuestions } from "@/lib/mock-data";
import { ChevronRight, Gem } from "lucide-react";
import Link from "next/link";

export default function TestsPage() {
  // Group questions by level for display
  const testsByLevel = mockTestQuestions.reduce((acc, q) => {
    (acc[q.level] = acc[q.level] || []).push(q);
    return acc;
  }, {} as Record<number, typeof mockTestQuestions>);

  const getTestCost = (level: number) => level * 5; // Example cost logic

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Practice Tests</h1>
        <p className="text-muted-foreground">
          Sharpen your skills and earn XP by completing tests for each level.
        </p>
      </div>

      <div className="space-y-6">
        {Object.entries(testsByLevel).map(([level, questions]) => (
          <Card key={level}>
            <CardHeader>
              <CardTitle className="font-headline">Level {level} Test</CardTitle>
              <CardDescription>Contains {questions.length} questions to test your knowledge.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <p className="flex-grow">This test covers fundamental concepts for Level {level}. Passing will unlock more challenges and rewards.</p>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-lg font-semibold text-primary">
                        <Gem className="h-5 w-5 text-sky-500" />
                        <span>Cost: {getTestCost(parseInt(level, 10))}</span>
                    </div>
                    <Button asChild>
                        <Link href={`/tests/${level}`}>
                        Start Test <ChevronRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
         <Card className="border-dashed">
            <CardHeader>
              <CardTitle className="font-headline text-muted-foreground">More tests coming soon!</CardTitle>
              <CardDescription>New challenges will be added regularly.</CardDescription>
            </CardHeader>
          </Card>
      </div>
    </div>
  );
}
