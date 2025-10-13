import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { ChatMessage } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function parseChatLog(log: string): ChatMessage[] {
  const messages: ChatMessage[] = [];
  const lines = log.split('\n');
  // Regex to match a line that starts a new message, e.g., [20/05/2024, 14:30:01]
  const messageStartRegex = /\[(\d{1,2}\/\d{1,2}\/\d{2,4}, \d{1,2}:\d{1,2}:\d{1,2})\]/;

  let currentMessage: ChatMessage | null = null;
  let messageIdCounter = 0;

  for (const line of lines) {
    const match = line.match(messageStartRegex);
    if (match) {
      // If a new message starts, push the previous one (if exists)
      if (currentMessage) {
        messages.push(currentMessage);
      }

      const parts = line.split('] ');
      const timestampStr = parts[0].substring(1);
      const rest = parts.slice(1).join('] ');
      const userMessageParts = rest.split(': ');
      const user = userMessageParts[0];
      const message = userMessageParts.slice(1).join(': ');
      
      // Basic date parsing - might need adjustment for different locales
      const dateParts = timestampStr.split(', ')[0].split('/');
      const timeParts = timestampStr.split(', ')[1].split(':');
      const day = parseInt(dateParts[0], 10);
      const month = parseInt(dateParts[1], 10) - 1; // JS months are 0-indexed
      const year = parseInt(dateParts[2], 10);
      const hours = parseInt(timeParts[0], 10);
      const minutes = parseInt(timeParts[1], 10);
      const seconds = parseInt(timeParts[2], 10);

      // Handle 2-digit years
      const fullYear = year < 100 ? 2000 + year : year;

      const timestamp = new Date(fullYear, month, day, hours, minutes, seconds);

      if (user && message) {
        currentMessage = {
          id: messageIdCounter++,
          timestamp,
          user,
          message: message.trim(),
        };
      }
    } else if (currentMessage) {
      // This is a continuation of the previous message
      currentMessage.message += '\n' + line.trim();
    }
  }

  // Push the last message
  if (currentMessage) {
    messages.push(currentMessage);
  }

  return messages;
}
