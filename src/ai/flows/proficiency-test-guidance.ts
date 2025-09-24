'use server';
/**
 * @fileOverview Guides a user through a proficiency test to assess their Mandarin level.
 *
 * - proficiencyTestGuidance - A function that guides the proficiency test process.
 * - ProficiencyTestGuidanceInput - The input type for the proficiencyTestGuidance function.
 * - ProficiencyTestGuidanceOutput - The return type for the proficiencyTestGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProficiencyTestGuidanceInputSchema = z.object({
  totalQuestionsAnswered: z.number().describe('The total number of questions the user has answered so far.'),
  correctAnswers: z
    .number()
    .describe('The number of correctly answered questions in the latest batch.'),
  questionBatch: z.array(z.string()).describe('A list of the questions in the latest batch.'),
  currentLevelGroup: z.enum(['A', 'B', 'C']).describe('The level group of the questions in the current batch (e.g., A for A-level questions).'),
});
export type ProficiencyTestGuidanceInput = z.infer<
  typeof ProficiencyTestGuidanceInputSchema
>;

const ProficiencyTestGuidanceOutputSchema = z.object({
  nextBatchSize: z.number().optional().describe('The number of questions to include in the next batch.'),
  nextLevelGroup: z.enum(['A', 'B', 'C']).optional().describe('The level group for the next batch of questions.'),
  suggestedLevel: z
    .enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'])
    .optional()
    .describe('The final suggested proficiency level of the user based on their overall performance.'),
});
export type ProficiencyTestGuidanceOutput = z.infer<
  typeof ProficiencyTestGuidanceOutputSchema
>;

export async function proficiencyTestGuidance(
  input: ProficiencyTestGuidanceInput
): Promise<ProficiencyTestGuidanceOutput> {
  return proficiencyTestGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'proficiencyTestGuidancePrompt',
  input: {schema: ProficiencyTestGuidanceInputSchema},
  output: {schema: ProficiencyTestGuidanceOutputSchema},
  prompt: `You are an adaptive Mandarin proficiency test guide. Your task is to determine the user's proficiency level (A1-C2) based on their answers and decide the next step in the test.

Here's the user's latest performance:
- Current Test Level Group: {{currentLevelGroup}}
- Questions in this batch: {{questionBatch}}
- Correct Answers in this batch: {{correctAnswers}}
- Total questions answered so far in the test: {{totalQuestionsAnswered}}

Here are the rules for determining the next step or final level:

**Initial State (totalQuestionsAnswered is 0, but this is handled by client):**
- The client starts with a mixed batch of 8 questions (2 from A, 3 from B, 3 from C). This prompt is called AFTER that first batch.

**Logic after the Initial 8-question batch (currentLevelGroup will be 'C' as it's the highest in the batch):**
- If correctAnswers is 1-4: The user's level is low. The next batch should be 8 questions from Level Group 'A'.
- If correctAnswers is 5-6: The user's level is intermediate. The next batch should be 8 questions from Level Group 'B'.
- If correctAnswers is 7-8: The user's level is high. The next batch should be 14 questions from Level Group 'C'.

**Logic for subsequent 'A' Level Group batches (currentLevelGroup is 'A'):**
- The batch size will be 8 questions, making a total of 16 (8 initial + 8 new).
- After this batch (totalQuestionsAnswered is 16), determine the final level based on TOTAL correct answers across all questions seen so far.
- If total correct answers is 1-9: Suggest final level 'A1'.
- If total correct answers is 10-14: Suggest final level 'A2'.
- For any other case at this stage, suggest 'A1'.

**Logic for subsequent 'B' Level Group batches (currentLevelGroup is 'B'):**
- The first batch size will be 8 questions.
- If correctAnswers in this 8-question batch is 1-6: The next batch should be 14 questions from Level Group 'B'.
  - After the 14-question batch, determine final level based on total correct: 1-9 -> 'B1', 10-14 -> 'B2'.
- If correctAnswers in this 8-question batch is 7-8: The next batch should be 14 questions from Level Group 'C'.
  - After the 14-question batch, determine final level based on total correct: 1-9 -> 'B2', 10-14 -> 'C1'.

**Logic for subsequent 'C' Level Group batches (currentLevelGroup is 'C'):**
- The first batch size will be 14 questions.
- After this batch, determine final level based on total correct answers in this batch.
- If total correct answers is 1-9: Suggest final level 'C1'.
- If total correct answers is 10-14: Suggest final level 'C2'.

Based on the rules, decide the next step. Either provide 'nextBatchSize' and 'nextLevelGroup' to continue the test, OR provide the final 'suggestedLevel'. Do not provide both. If you suggest a final level, the test is over.
`,
});

const proficiencyTestGuidanceFlow = ai.defineFlow(
  {
    name: 'proficiencyTestGuidanceFlow',
    inputSchema: ProficiencyTestGuidanceInputSchema,
    outputSchema: ProficiencyTestGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
