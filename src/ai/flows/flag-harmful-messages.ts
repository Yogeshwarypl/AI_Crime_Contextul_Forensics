'use server';
/**
 * @fileOverview This file defines a Genkit flow for flagging harmful messages
 *  containing threats, harassment, or abusive content using sentiment analysis.
 *
 * - flagHarmfulMessages - A function that flags harmful messages.
 * - FlagHarmfulMessagesInput - The input type for the flagHarmfulMessages function.
 * - FlagHarmfulMessagesOutput - The return type for the flagHarmfulMessages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FlagHarmfulMessagesInputSchema = z.object({
  message: z
    .string()
    .describe('The message content to be analyzed for harmful content.'),
});
export type FlagHarmfulMessagesInput = z.infer<typeof FlagHarmfulMessagesInputSchema>;

const FlagHarmfulMessagesOutputSchema = z.object({
  isHarmful: z
    .boolean()
    .describe(
      'Whether the message contains threats, harassment, or abusive content.'
    ),
  reason: z
    .string()
    .describe('The reason why the message was flagged as harmful.'),
  sentimentScore: z.number().describe('The sentiment score of the message.'),
});
export type FlagHarmfulMessagesOutput = z.infer<
  typeof FlagHarmfulMessagesOutputSchema
>;

export async function flagHarmfulMessages(
  input: FlagHarmfulMessagesInput
): Promise<FlagHarmfulMessagesOutput> {
  return flagHarmfulMessagesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'flagHarmfulMessagesPrompt',
  input: {schema: FlagHarmfulMessagesInputSchema},
  output: {schema: FlagHarmfulMessagesOutputSchema},
  prompt: `You are an AI assistant specializing in identifying harmful content in text messages.
  Analyze the following message and determine if it contains threats, harassment, or abusive content.

  Message: {{{message}}}

  Based on your analysis, determine if the message is harmful and provide a reason for your determination.
  Also, provide a sentiment score for the message, ranging from -1 (very negative) to 1 (very positive).

  Ensure that the output is a valid JSON object conforming to the FlagHarmfulMessagesOutputSchema.
  `,
});

const flagHarmfulMessagesFlow = ai.defineFlow(
  {
    name: 'flagHarmfulMessagesFlow',
    inputSchema: FlagHarmfulMessagesInputSchema,
    outputSchema: FlagHarmfulMessagesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
