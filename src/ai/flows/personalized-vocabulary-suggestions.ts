'use server';

/**
 * @fileOverview This file implements the PersonalizedVocabularySuggestions flow,
 * which suggests relevant Mandarin vocabulary based on user-selected topics
 * by leveraging an LLM to find content and suggest related vocabulary.
 *
 * @fileExport personalizedVocabularySuggestions -  Suggests relevant Mandarin vocabulary based on user-selected topics.
 * @fileExport PersonalizedVocabularySuggestionsInput - The input type for the personalizedVocabularySuggestions function.
 * @fileExport PersonalizedVocabularySuggestionsOutput - The return type for the personalizedVocabularySuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedVocabularySuggestionsInputSchema = z.object({
  topic: z.string().describe('The chosen topic for vocabulary suggestions.'),
  keywords: z.string().describe('A comma separated list of keywords related to vocabulary that the user wants to learn'),
});
export type PersonalizedVocabularySuggestionsInput = z.infer<typeof PersonalizedVocabularySuggestionsInputSchema>;

const PersonalizedVocabularySuggestionsOutputSchema = z.object({
  suggestedVocabulary: z.array(z.string()).describe('An array of suggested Mandarin vocabulary words.'),
});
export type PersonalizedVocabularySuggestionsOutput = z.infer<typeof PersonalizedVocabularySuggestionsOutputSchema>;

export async function personalizedVocabularySuggestions(input: PersonalizedVocabularySuggestionsInput): Promise<PersonalizedVocabularySuggestionsOutput> {
  return personalizedVocabularySuggestionsFlow(input);
}

const vocabularySuggestionPrompt = ai.definePrompt({
  name: 'vocabularySuggestionPrompt',
  input: {schema: PersonalizedVocabularySuggestionsInputSchema},
  output: {schema: PersonalizedVocabularySuggestionsOutputSchema},
  prompt: `You are a Mandarin Chinese language expert. Based on the topic and keywords provided, suggest a list of relevant Mandarin vocabulary words.

  Topic: {{{topic}}}
  Keywords: {{{keywords}}}

  Please provide a list of 10 vocabulary words related to the topic and keywords.`, 
});

const personalizedVocabularySuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedVocabularySuggestionsFlow',
    inputSchema: PersonalizedVocabularySuggestionsInputSchema,
    outputSchema: PersonalizedVocabularySuggestionsOutputSchema,
  },
  async input => {
    const {output} = await vocabularySuggestionPrompt(input);
    return output!;
  }
);
