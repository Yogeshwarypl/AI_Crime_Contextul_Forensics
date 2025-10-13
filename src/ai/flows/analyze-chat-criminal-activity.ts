'use server';

/**
 * @fileOverview Analyzes a chat log for potentially criminal activity.
 *
 * - analyzeChatForCriminalActivity - A function that analyzes a chat log for criminal activity.
 * - AnalyzeChatForCriminalActivityInput - The input type for the analyzeChatForCriminalActivity function.
 * - AnalyzeChatForCriminalActivityOutput - The return type for the analyzeChatForCriminalActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeChatForCriminalActivityInputSchema = z.object({
  chatLog: z.string().describe('The chat log content to analyze.'),
});
export type AnalyzeChatForCriminalActivityInput = z.infer<
  typeof AnalyzeChatForCriminalActivityInputSchema
>;

const CriminalActivityReportSchema = z.object({
  flaggedMessages: z
    .array(z.string())
    .describe(
      'List of messages flagged as potentially containing criminal activity.'
    ),
  summary: z.string().describe('A summary of the analysis results.'),
});

const AnalyzeChatForCriminalActivityOutputSchema = z.object({
  criminalActivityReport: CriminalActivityReportSchema.describe(
    'Report of criminal activities found in the chat log.'
  ),
});
export type AnalyzeChatForCriminalActivityOutput = z.infer<
  typeof AnalyzeChatForCriminalActivityOutputSchema
>;

export async function analyzeChatForCriminalActivity(
  input: AnalyzeChatForCriminalActivityInput
): Promise<AnalyzeChatForCriminalActivityOutput> {
  return analyzeChatForCriminalActivityFlow(input);
}

const analyzeChatPrompt = ai.definePrompt({
  name: 'analyzeChatPrompt',
  input: {schema: AnalyzeChatForCriminalActivityInputSchema},
  output: {schema: AnalyzeChatForCriminalActivityOutputSchema},
  prompt: `You are an expert in identifying criminal activities within chat logs.
Analyze the following chat log for potential threats, harassment, fraud, or other illegal activities.

Chat Log:
{{chatLog}}

Identify and flag any messages that contain potentially criminal content. Provide a summary of your findings.

Output ONLY in JSON format:
`,
});

const analyzeChatForCriminalActivityFlow = ai.defineFlow(
  {
    name: 'analyzeChatForCriminalActivityFlow',
    inputSchema: AnalyzeChatForCriminalActivityInputSchema,
    outputSchema: AnalyzeChatForCriminalActivityOutputSchema,
  },
  async input => {
    const {output} = await analyzeChatPrompt(input);
    return output!;
  }
);
