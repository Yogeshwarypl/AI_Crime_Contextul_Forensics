
"use client";

import { useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import type { ChatMessage } from "@/lib/types";

interface WordCloudChartProps {
  chatLog: ChatMessage[];
}

const stopWords = new Set([
  "i", "me", "my", "myself", "we", "our", "ours", "ourselves", "you", "your", 
  "yours", "yourself", "yourselves", "he", "him", "his", "himself", "she", "her", 
  "hers", "herself", "it", "its", "itself", "they", "them", "their", "theirs", 
  "themselves", "what", "which", "who", "whom", "this", "that", "these", "those", 
  "am", "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", 
  "having", "do", "does", "did", "doing", "a", "an", "the", "and", "but", "if", 
  "or", "because", "as", "until", "while", "of", "at", "by", "for", "with", 
  "about", "against", "between", "into", "through", "during", "before", "after", 
  "above", "below", "to", "from", "up", "down", "in", "out", "on", "off", "over", 
  "under", "again", "further", "then", "once", "here", "there", "when", "where", 
  "why", "how", "all", "any", "both", "each", "few", "more", "most", "other", 
  "some", "such", "no", "nor", "not", "only", "own", "same", "so", "than", "too", 
  "very", "s", "t", "can", "will", "just", "don", "should", "now", "<media", "omitted>"
]);

export function WordCloudChart({ chatLog }: WordCloudChartProps) {
  const wordFrequencies = useMemo(() => {
    const frequencies: { [key: string]: number } = {};
    
    chatLog.forEach((entry) => {
      const words = entry.message.toLowerCase().match(/\b(\w+)\b/g);
      if (words) {
        words.forEach((word) => {
          if (!stopWords.has(word) && isNaN(parseInt(word))) {
            frequencies[word] = (frequencies[word] || 0) + 1;
          }
        });
      }
    });

    const sortedWords = Object.entries(frequencies)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 30); // Limit to top 30 words for better visualization

    const maxFreq = sortedWords.length > 0 ? sortedWords[0][1] : 1;
    const minFreq = sortedWords.length > 0 ? sortedWords[sortedWords.length - 1][1] : 1;

    return sortedWords.map(([text, value], index) => {
      const size = 14 + (40 * (value - minFreq)) / Math.max(1, maxFreq - minFreq);
      
      const angle = (index / sortedWords.length) * 360;
      const radius = (1 - (index / sortedWords.length)) * 40;
      const top = 50 + radius * Math.sin(angle * (Math.PI / 180));
      const left = 50 + radius * Math.cos(angle * (Math.PI / 180));

      return { 
        text, 
        value, 
        style: { 
          fontSize: `${Math.max(12, size)}px`,
          top: `${top}%`,
          left: `${left}%`,
          transform: `translate(-50%, -50%) rotate(${Math.random() * 90 - 45}deg)`,
         }
      };
    });
  }, [chatLog]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Frequent Terms</CardTitle>
        <CardDescription>
          A word cloud of the most common terms in the chat log.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative h-[300px] w-full overflow-hidden rounded-lg border bg-background p-4">
          {wordFrequencies.length > 0 ? (
            wordFrequencies.map((word) => (
              <span
                key={word.text}
                className="absolute cursor-default transition-all duration-300"
                style={word.style}
                title={`Count: ${word.value}`}
              >
                {word.text}
              </span>
            ))
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <p className="text-muted-foreground">No data for word cloud.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
