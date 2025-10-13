'use server';

import { analyzeChatForCriminalActivity } from '@/ai/flows/analyze-chat-criminal-activity';
import type { AnalyzeChatForCriminalActivityOutput } from '@/ai/flows/analyze-chat-criminal-activity';

export async function processChatLog(chatLog: string): Promise<AnalyzeChatForCriminalActivityOutput> {
  if (!chatLog) {
    throw new Error('Chat log is empty.');
  }

  try {
    const result = await analyzeChatForCriminalActivity({ chatLog });
    if (!result || !result.criminalActivityReport) {
        throw new Error("AI analysis did not return a valid report.");
    }
    return result;
  } catch (error) {
    console.error('Error analyzing chat log:', error);
    throw new Error('Failed to analyze chat log. Please try again.');
  }
}
