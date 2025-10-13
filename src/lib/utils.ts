import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { ChatMessage } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function parseChatLog(log: string): ChatMessage[] {
  const messages: ChatMessage[] = [];
  const lines = log.split('\n');
  // Regex to match a line that starts a new message, e.g., [20/05/2024, 14:30:01] or 5/20/24, 14:30 -
  const messageStartRegex = /^(?:\[?(\d{1,2}\/\d{1,2}\/\d{2,4}, \d{1,2}:\d{1,2}:\d{1,2}(?: [AP]M)?)|(\d{1,2}\/\d{1,2}\/\d{2,4}, \d{1,2}:\d{1,2}) - )/;

  let currentMessage: ChatMessage | null = null;
  let messageIdCounter = 0;

  for (const line of lines) {
      const match = line.match(messageStartRegex);
      if (match) {
          if (currentMessage) {
              messages.push({...currentMessage, message: currentMessage.message.trim()});
          }

          const fullLine = line.split(']');
          const contentPart = (fullLine.length > 1 ? fullLine.slice(1).join(']') : fullLine[0].split(' - ')[1] || '').trim();
          const userMessageParts = contentPart.split(': ');
          const user = userMessageParts.length > 1 ? userMessageParts[0] : 'System';
          const message = userMessageParts.length > 1 ? userMessageParts.slice(1).join(': ') : contentPart;

          const timestampStr = match[1] || match[2];
          
          let timestamp: Date;
          try {
            // Attempt to parse various date formats
            timestamp = new Date(timestampStr.replace(/,/, ''));
            if (isNaN(timestamp.getTime())) {
               // Handle DD/MM/YYYY format if primary parsing fails
               const parts = timestampStr.match(/(\d+)\/(\d+)\/(\d+)/);
               if (parts) {
                    const year = parseInt(parts[3]) < 100 ? 2000 + parseInt(parts[3]) : parseInt(parts[3]);
                    timestamp = new Date(year, parseInt(parts[2]) - 1, parseInt(parts[1]));
               } else {
                   throw new Error("Invalid date format");
               }
            }
          } catch(e) {
            console.error("Could not parse date:", timestampStr);
            timestamp = new Date(); // Fallback
          }


          if (user && message) {
              currentMessage = {
                  id: messageIdCounter++,
                  timestamp,
                  user,
                  message: message.trim(),
              };
          } else {
            currentMessage = null;
          }
      } else if (currentMessage) {
          currentMessage.message += '\n' + line;
      }
  }

  if (currentMessage) {
      messages.push({...currentMessage, message: currentMessage.message.trim()});
  }

  return messages;
}