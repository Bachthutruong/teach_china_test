import { TestClient } from "@/components/tests/test-client";
import { mockTestQuestions } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export default function TestTakingPage({ params }: { params: { level: string } }) {
  const level = parseInt(params.level, 10);
  if (isNaN(level)) {
    notFound();
  }

  const questionsForLevel = mockTestQuestions.filter(q => q.level === level);

  if (questionsForLevel.length === 0) {
    // Or render a "coming soon" page
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Level {level} Test</h1>
        <p className="text-muted-foreground">
          Answer the questions to the best of your ability.
        </p>
      </div>
      <Suspense fallback={<div>Loading test...</div>}>
        <TestClient questions={questionsForLevel} level={level} />
      </Suspense>
    </div>
  );
}
