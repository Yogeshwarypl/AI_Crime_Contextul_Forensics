import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-chat-criminal-activity.ts';
import '@/ai/flows/analyze-chat-with-bert.ts';
import '@/ai/flows/flag-harmful-messages.ts';
