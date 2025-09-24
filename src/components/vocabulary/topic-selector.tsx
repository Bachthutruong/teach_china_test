"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { personalizedVocabularySuggestions } from "@/ai/flows/personalized-vocabulary-suggestions";
import { mockVocabulary } from "@/lib/mock-data";
import type { VocabularyWord } from "@/lib/types";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  topic: z.string().min(2, { message: "Topic must be at least 2 characters." }),
  keywords: z.string().optional(),
});

type TopicSelectorProps = {
  onSelect: (words: VocabularyWord[]) => void;
};

export function TopicSelector({ onSelect }: TopicSelectorProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { topic: "Food", keywords: "restaurants, cooking, fruit" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      const result = await personalizedVocabularySuggestions({
        topic: values.topic,
        keywords: values.keywords || "",
      });
      
      if (result && result.suggestedVocabulary && result.suggestedVocabulary.length > 0) {
        onSelect(result.suggestedVocabulary);
      } else {
        toast({
          title: "No Suggestions Found",
          description: "The AI couldn't find vocabulary for that topic. Please try another.",
          variant: "destructive"
        });
        // Fallback to mock data on empty result
        onSelect(mockVocabulary.slice(0, 4));
      }

    } catch (error) {
      console.error("Failed to get suggestions:", error);
      toast({
        title: "AI Error",
        description: "There was a problem getting suggestions. Using sample words instead.",
        variant: "destructive"
      });
      // Fallback to mock data on error
      onSelect(mockVocabulary.slice(0, 4));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Choose Your Vocabulary</CardTitle>
        <CardDescription>
          Tell us what you want to learn. Our AI will create a personalized word list for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Main Topic</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Travel, Business, Hobbies" {...field} />
                  </FormControl>
                  <FormDescription>
                    What's the general theme you're interested in?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="keywords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Keywords (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., airport, hotel, tickets" {...field} />
                  </FormControl>
                  <FormDescription>
                    Add some comma-separated keywords for more specific results.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? "Generating Words..." : "Start Learning"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
