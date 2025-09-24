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
  level: z.enum(['A', 'B', 'C']).describe('The current proficiency level of the user.'),
  correctAnswers: z
    .number()
    .describe('The number of correctly answered questions at the current level.'),
  question: z.string().describe('The last question that was asked.'),
  answer: z.string().describe('The answer to the last question that was asked.'),
});
export type ProficiencyTestGuidanceInput = z.infer<
  typeof ProficiencyTestGuidanceInputSchema
>;

const ProficiencyTestGuidanceOutputSchema = z.object({
  nextQuestion: z.string().describe('The next question to ask the user.'),
  suggestedLevel: z
    .enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'])
    .optional()
    .describe('The suggested proficiency level of the user based on their performance.'),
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
  prompt: `You are an adaptive Mandarin proficiency test guide. The user is currently at level {{level}} and has answered {{correctAnswers}} questions correctly.

The last question was: {{question}}
The user answered: {{answer}}

Based on this information, suggest the next question to ask the user. If the user has answered enough questions correctly to potentially qualify for a proficiency level, suggest a proficiency level in the "suggestedLevel" output field. Valid levels are A1, A2, B1, B2, C1, and C2.  Omit the "suggestedLevel" output field if the user has not yet answered enough questions correctly to determine their proficiency.

Rules for leveling:
- Correct answers between 1 and 9 result in level A2, B1, B2, or C1 proficiency.
- Correct answers between 10 and 14 result in level A2, B1, B2, or C1 proficiency.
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
