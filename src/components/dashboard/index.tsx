
"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { OverviewStats } from "@/components/dashboard/overview-stats";
import { CategoryChart } from "@/components/dashboard/category-chart";
import { FlaggedMessagesTable } from "@/components/dashboard/flagged-messages-table";
import { ReportModal } from "@/components/dashboard/report-modal";
import { WordCloudChart } from "@/components/dashboard/word-cloud-chart";
import type {
  AnalysisResult,
  FlaggedMessage,
  CategoryData,
} from "@/lib/types";
import { format } from "date-fns";

interface DashboardProps {
  analysisResult: AnalysisResult;
  onReset: () => void;
}

export function Dashboard({ analysisResult, onReset }: DashboardProps) {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [messages, setMessages] = useState<FlaggedMessage[]>(
    analysisResult.flaggedMessages
  );

  const handleUpdateMessageStatus = (
    messageId: number,
    status: "approved" | "rejected"
  ) => {
    setMessages((prevMessages) =>
      prevMessages.map((msg) =>
        msg.id === messageId ? { ...msg, status } : msg
      )
    );
  };

  const overviewStats = useMemo(() => {
    if (!analysisResult)
      return {
        totalMessages: 0,
        flaggedMessagesCount: 0,
        users: 0,
        period: "",
      };

    const firstMessage = analysisResult.chatLog[0];
    const lastMessage =
      analysisResult.chatLog[analysisResult.chatLog.length - 1];
    const userSet = new Set(analysisResult.chatLog.map((m) => m.user));

    const period =
      firstMessage && lastMessage
        ? `${format(firstMessage.timestamp, "MMM d, yyyy")} - ${format(
            lastMessage.timestamp,
            "MMM d, yyyy"
          )}`
        : "N/A";

    return {
      totalMessages: analysisResult.chatLog.length,
      flaggedMessagesCount: analysisResult.flaggedMessages.length,
      users: userSet.size,
      period,
    };
  }, [analysisResult]);

  const categoryData: CategoryData = useMemo(() => {
    const data = {
      Threat: 0,
      Harassment: 0,
      Fraud: 0,
      Other: 0,
    };
    messages.forEach((msg) => {
      data[msg.category] = (data[msg.category] || 0) + 1;
    });

    return [
      { name: "Threat", value: data.Threat, fill: "hsl(var(--chart-5))" },
      { name: "Harassment", value: data.Harassment, fill: "hsl(var(--chart-3))" },
      { name: "Fraud", value: data.Fraud, fill: "hsl(var(--chart-4))" },
      { name: "Other", value: data.Other, fill: "hsl(var(--chart-2))" },
    ];
  }, [messages]);

  const updatedAnalysisResult = { ...analysisResult, flaggedMessages: messages };

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Analysis Dashboard</h1>
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsReportModalOpen(true)}>
            View Forensic Report
            </Button>
            <Button variant="secondary" onClick={onReset}>Analyze New File</Button>
        </div>
      </div>

      <div className="grid gap-6">
        <OverviewStats stats={overviewStats} />
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <FlaggedMessagesTable
              messages={messages}
              onUpdateStatus={handleUpdateMessageStatus}
            />
          </div>
          <CategoryChart data={categoryData} />
        </div>
        <div>
          <WordCloudChart chatLog={analysisResult.chatLog} />
        </div>
      </div>
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        analysisResult={updatedAnalysisResult}
      />
    </div>
  );
}
