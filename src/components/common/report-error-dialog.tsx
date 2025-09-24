"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useToast } from "@/hooks/use-toast"

const reportReasons = [
  "Incorrect Meaning",
  "Incorrect Pinyin",
  "Audio Problem",
  "Typo in Example",
  "Other",
]

const formSchema = z.object({
  reason: z.string().min(1, "Please select a reason."),
  description: z.string().max(500, "Description is too long.").optional(),
})

type ReportErrorDialogProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  itemType: "Vocabulary" | "Test Question";
  itemId: string;
  itemContent: string;
};

export function ReportErrorDialog({ isOpen, setIsOpen, itemType, itemId, itemContent }: ReportErrorDialogProps) {
  const { toast } = useToast()
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { reason: "", description: "" },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Report submitted:", {
      itemType,
      itemId,
      ...values,
    });
    // In a real app, this would be a server action.
    toast({
      title: "Report Submitted",
      description: "Thank you for your feedback! Our team will review it shortly.",
    });
    form.reset();
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Report an Error</DialogTitle>
          <DialogDescription>
            Help us improve! Let us know what's wrong with the {itemType.toLowerCase()}: "{itemContent}".
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>What seems to be the problem?</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col space-y-1"
                    >
                      {reportReasons.map((reason) => (
                        <FormItem key={reason} className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value={reason} />
                          </FormControl>
                          <FormLabel className="font-normal">{reason}</FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us more about the issue..."
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Provide more detail if necessary.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Submit Report</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
