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
import type { VocabularyWord } from '@/lib/types';
import {z} from 'genkit';

const PersonalizedVocabularySuggestionsInputSchema = z.object({
  topic: z.string().describe('The chosen topic for vocabulary suggestions.'),
  keywords: z.string().describe('A comma separated list of keywords related to vocabulary that the user wants to learn'),
});
export type PersonalizedVocabularySuggestionsInput = z.infer<typeof PersonalizedVocabularySuggestionsInputSchema>;


const VocabWordSchema = z.object({
  id: z.string(),
  word: z.string(),
  pinyin: z.string(),
  partOfSpeech: z.string(),
  meaning: z.string(),
  synonyms: z.array(z.string()),
  antonyms: z.array(z.string()),
  exampleSentences: z.array(z.string()),
  audioUrl: z.string(),
  level: z.number(),
  topics: z.array(z.string()),
  questions: z.array(z.object({
    id: z.string(),
    question: z.string(),
    options: z.array(z.string()),
    correctAnswer: z.string()
  })),
});

const PersonalizedVocabularySuggestionsOutputSchema = z.object({
  suggestedVocabulary: z.array(VocabWordSchema).describe('An array of suggested Mandarin vocabulary words with full details.'),
});
export type PersonalizedVocabularySuggestionsOutput = z.infer<typeof PersonalizedVocabularySuggestionsOutputSchema>;

export async function personalizedVocabularySuggestions(input: PersonalizedVocabularySuggestionsInput): Promise<PersonalizedVocabularySuggestionsOutput> {
  return personalizedVocabularySuggestionsFlow(input);
}

const vocabularySuggestionPrompt = ai.definePrompt({
  name: 'vocabularySuggestionPrompt',
  input: {schema: PersonalizedVocabularySuggestionsInputSchema},
  output: {schema: PersonalizedVocabularySuggestionsOutputSchema},
  prompt: `You are a Mandarin Chinese language expert. Based on the topic and keywords provided, suggest a list of 10 relevant Mandarin vocabulary words.

For each word, provide the following details:
- A unique ID (e.g., vocab1, vocab2)
- The Mandarin word
- Pinyin
- Part of speech
- English meaning
- Synonyms (if any)
- Antonyms (if any)
- An example sentence in Mandarin with English translation
- A mock audio URL (e.g., /audio/word.mp3)
- A difficulty level (1-6)
- Relevant topics
- One multiple-choice question to test understanding of the word. The question should have an id, the question text, 4 options, and the correct answer.

Topic: {{{topic}}}
Keywords: {{{keywords}}}
`, 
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
