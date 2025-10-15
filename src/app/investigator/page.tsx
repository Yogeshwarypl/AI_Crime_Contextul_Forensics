
"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { FileUploader } from "@/components/file-uploader";
import { Dashboard } from "@/components/dashboard";
import { processChatLog, processChatLogWithBERT } from "@/app/actions";
import { parseChatLog } from "@/lib/utils";
import type { AnalysisResult, ChatMessage, FlaggedMessage } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction } from "lucide-react";

// Mock categories as the AI model doesn't provide them.
const categories: FlaggedMessage["category"][] = [
  "Threat",
  "Harassment",
  "Fraud",
  "Other",
];

export default function InvestigatorPage() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileProcess = async (
    fileContent: string,
    model: "llm" | "bert"
  ) => {
    setIsLoading(true);
    setAnalysisResult(null);

    try {
      const parsedChat = parseChatLog(fileContent);
      if (parsedChat.length === 0) {
        throw new Error(
          "Could not parse chat log. Please check the file format."
        );
      }
      
      const aiResult =
        model === "llm"
          ? await processChatLog(fileContent)
          : await processChatLogWithBERT(fileContent);

      if (!aiResult.criminalActivityReport) {
        throw new Error("Analysis failed to produce a report.");
      }

      const { summary, flaggedMessages: flaggedMessagesStrings } =
        aiResult.criminalActivityReport;

      const flaggedMessages: FlaggedMessage[] = flaggedMessagesStrings
        .map((flaggedStr) => {
          const foundMessage = parsedChat.find(
            (chatMsg) =>
              chatMsg.message.includes(flaggedStr) ||
              flaggedStr.includes(chatMsg.message)
          );

          if (foundMessage) {
            return {
              ...foundMessage,
              // Assign a random category for demonstration purposes
              category:
                categories[Math.floor(Math.random() * categories.length)],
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
  };

  return (
    <div className="flex-1">
      {analysisResult ? (
        <Dashboard analysisResult={analysisResult} onReset={handleReset} />
      ) : (
        <div className="container mx-auto max-w-4xl py-12 px-4 md:px-6">
          <Tabs defaultValue="llm">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="llm">Analysis with LLMs</TabsTrigger>
              <TabsTrigger value="bert">Analysis with NLP (BERT)</TabsTrigger>
            </TabsList>
            <TabsContent value="llm">
              <FileUploader
                onProcess={(content) => handleFileProcess(content, "llm")}
                isLoading={isLoading}
                modelName="Gemini 2.5 Flash"
              />
            </TabsContent>
            <TabsContent value="bert">
               <FileUploader
                onProcess={(content) => handleFileProcess(content, "bert")}
                isLoading={isLoading}
                modelName="BERT (Simulated)"
                description="This analysis uses a Gemini model prompted to perform NLP-style classification."
              />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
}
