import { ProficiencyTestClient } from "@/components/proficiency/proficiency-test-client";
import { mockUser } from "@/lib/mock-data";
import { Suspense } from "react";

export default function ProficiencyTestPage() {
  const proficiencyTestCost = 50;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Language Proficiency Test</h1>
        <p className="text-muted-foreground">
          Let our AI assess your Mandarin level. This adaptive test costs {proficiencyTestCost} coins to attempt.
        </p>
      </div>
      <Suspense fallback={<div>Loading test...</div>}>
        <ProficiencyTestClient cost={proficiencyTestCost} userCoins={mockUser.coins} />
      </Suspense>
    </div>
  );
}
