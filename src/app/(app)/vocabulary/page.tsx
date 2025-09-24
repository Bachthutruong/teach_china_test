import { VocabularyLearningClient } from "@/components/vocabulary/vocabulary-learning-client";
import { Suspense } from "react";

export default function VocabularyPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Vocabulary Practice</h1>
        <p className="text-muted-foreground">
          Choose a topic to get AI-powered suggestions or review your saved words.
        </p>
      </div>
      <Suspense fallback={<div>Loading vocabulary...</div>}>
        <VocabularyLearningClient />
      </Suspense>
    </div>
  );
}
