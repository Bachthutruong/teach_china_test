import { ProficiencyTestClient } from "@/components/proficiency/proficiency-test-client";
import { Suspense } from "react";

export default function ProficiencyTestPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Language Proficiency Test</h1>
        <p className="text-muted-foreground">
          Let our AI assess your Mandarin level. This test is adaptive and will adjust to your skill.
        </p>
      </div>
      <Suspense fallback={<div>Loading test...</div>}>
        <ProficiencyTestClient />
      </Suspense>
    </div>
  );
}
