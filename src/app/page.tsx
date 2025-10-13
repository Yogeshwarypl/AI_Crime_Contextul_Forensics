"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/header";
import { FileUploader } from "@/components/file-uploader";
import { Dashboard } from "@/components/dashboard";
import { processChatLog } from "@/app/actions";
import { parseChatLog } from "@/lib/utils";
import type { AnalysisResult, ChatMessage, FlaggedMessage } from "@/lib/types";

// Mock categories as the AI model doesn't provide them.
const categories: FlaggedMessage["category"][] = [
  "Threat",
  "Harassment",
  "Fraud",
  "Other",
];

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileProcess = async (fileContent: string) => {
    setIsLoading(true);
    setAnalysisResult(null);

    try {
      const parsedChat = parseChatLog(fileContent);
      if (parsedChat.length === 0) {
        throw new Error(
          "Could not parse chat log. Please check the file format."
        );
      }

      const aiResult = await processChatLog(fileContent);
      if (!aiResult.criminalActivityReport) {
        throw new Error("Analysis failed to produce a report.");
      }

      const { summary, flaggedMessages: flaggedMessagesStrings } =
        aiResult.criminalActivityReport;

      const flaggedMessages: FlaggedMessage[] = flaggedMessagesStrings
        .map((flaggedStr) => {
          const foundMessage = parsedChat.find((chatMsg) =>
            chatMsg.message.includes(flaggedStr) || flaggedStr.includes(chatMsg.message)
          );

          if (foundMessage) {
            return {
              ...foundMessage,
              // Assign a random category for demonstration purposes
              category: categories[Math.floor(Math.random() * categories.length)],
              status: "pending",
            };
          }
          return null;
        })
        .filter((msg): msg is FlaggedMessage => msg !== null);

      setAnalysisResult({
        summary,
        flaggedMessages,
        chatLog: parsedChat,
      });

      toast({
        title: "Analysis Complete",
        description: "Chat log has been successfully analyzed.",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "An unknown error occurred.";
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: message,
      });
      setAnalysisResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        {analysisResult ? (
          <Dashboard analysisResult={analysisResult} onReset={handleReset} />
        ) : (
          <FileUploader onProcess={handleFileProcess} isLoading={isLoading} />
        )}
      </main>
    </div>
  );
}
