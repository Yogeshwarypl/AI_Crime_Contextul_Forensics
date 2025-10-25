
import { BrainCircuit } from "lucide-react";
import { FeedbackTable } from "@/components/admin/feedback-table";
import type { FeedbackMessage } from "@/lib/types";

const placeholderFeedbackData: FeedbackMessage[] = [
  {
    id: "msg-001",
    message: "I'm going to find you.",
    originalCategory: "Threat",
    predictedCategory: "Threat",
    isCorrect: true,
  },
  {
    id: "msg-002",
    message: "Send me the money or else.",
    originalCategory: "Fraud",
    predictedCategory: "Threat",
    isCorrect: false,
  },
  {
    id: "msg-003",
    message: "You're a terrible person.",
    originalCategory: "Harassment",
    predictedCategory: "Harassment",
    isCorrect: true,
  },
  {
    id: "msg-004",
    message: "This is a great deal, don't miss out!",
    originalCategory: "Other",
    predictedCategory: "Fraud",
    isCorrect: false,
  },
    {
    id: "msg-005",
    message: "I know where you live, be careful.",
    originalCategory: "Threat",
    predictedCategory: "Threat",
    isCorrect: true,
  },
];


export default function FeedbackPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex items-center gap-4 mb-8">
        <BrainCircuit className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">Adaptive Learning & Feedback</h1>
      </div>
       <p className="text-muted-foreground mb-6">
        Review the AI's classifications and provide corrections to improve its accuracy over time. Submitted feedback will be used to fine-tune the model in future updates. This dashboard currently uses placeholder data.
      </p>
      <FeedbackTable initialData={placeholderFeedbackData} />
    </div>
  );
}
