'use server';

/**
 * @fileOverview Analyzes a chat log using an NLP-focused approach.
 *
 * - analyzeChatWithBERT - A function that analyzes a chat log with a focus on NLP tasks.
 * - AnalyzeChatWithBERTInput - The input type for the analyzeChatWithBERT function.
 * - AnalyzeChatWithBERTOutput - The return type for the analyzeChatWithBERT function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeChatWithBERTInputSchema = z.object({
  chatLog: z.string().describe('The chat log content to analyze.'),
});
export type AnalyzeChatWithBERTInput = z.infer<
  typeof AnalyzeChatWithBERTInputSchema
>;

const CriminalActivityReportSchema = z.object({
  flaggedMessages: z
    .array(z.string())
    .describe(
      'List of messages flagged as potentially containing criminal activity.'
    ),
  summary: z
    .string()
    .describe('A summary of the analysis results based on NLP classification.'),
});

const AnalyzeChatWithBERTOutputSchema = z.object({
  criminalActivityReport: CriminalActivityReportSchema.describe(
    'Report of criminal activities found in the chat log.'
  ),
});
export type AnalyzeChatWithBERTOutput = z.infer<
  typeof AnalyzeChatWithBERTOutputSchema
>;

export async function analyzeChatWithBERT(
  input: AnalyzeChatWithBERTInput
): Promise<AnalyzeChatWithBERTOutput> {
  return analyzeChatWithBERTFlow(input);
}

const analyzeChatPrompt = ai.definePrompt({
  name: 'analyzeChatWithBERTPrompt',
  input: {schema: AnalyzeChatWithBERTInputSchema},
  output: {schema: AnalyzeChatWithBERTOutputSchema},
  prompt: `You are an NLP model performing forensic analysis on a chat log. Your task is to function like a fine-tuned BERT model for text classification.

Analyze the following chat log and classify messages into categories like "threat," "harassment," "fraud," or "neutral."

Chat Log:
{{chatLog}}

Based on your classification, identify and extract only the messages that are NOT neutral. Then, provide a technical summary of the findings, mentioning the number of messages classified under each category.

Output ONLY in JSON format.
`,
});

const analyzeChatWithBERTFlow = ai.defineFlow(
  {
    name: 'analyzeChatWithBERTFlow',
    inputSchema: AnalyzeChatWithBERTInputSchema,
    outputSchema: AnalyzeChatWithBERTOutputSchema,
  },
  async input => {
    const {output} = await analyzeChatPrompt(input);
    return output!;
  }
);
