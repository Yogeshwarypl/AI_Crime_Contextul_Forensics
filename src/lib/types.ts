
export type ChatMessage = {
  id: number;
  timestamp: Date;
  user: string;
  message: string;
};

export type FlaggedMessageCategory = "Threat" | "Harassment" | "Fraud" | "Other";

export type FlaggedMessage = ChatMessage & {
  category: FlaggedMessageCategory;
  status: "pending" | "approved" | "rejected";
};

export type AnalysisResult = {
  summary: string;
  flaggedMessages: FlaggedMessage[];
  chatLog: ChatMessage[];
};

export type OverviewStats = {
  totalMessages: number;
  flaggedMessagesCount: number;
  users: number;
  period: string;
};

export type CategoryData = {
  name: FlaggedMessageCategory;
  value: number;
  fill: string;
}[];

export type FeedbackMessage = {
  id: string;
  message: string;
  originalCategory: FlaggedMessageCategory;
  predictedCategory: FlaggedMessageCategory;
  isCorrect: boolean;
};
