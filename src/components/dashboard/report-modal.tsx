"use client";

import { useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { AnalysisResult } from "@/lib/types";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysisResult: AnalysisResult;
}

export function ReportModal({
  isOpen,
  onClose,
  analysisResult,
}: ReportModalProps) {
  const reportContentRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow && reportContentRef.current) {
      const reportHtml = reportContentRef.current.innerHTML;
      printWindow.document.write(`
        <html>
          <head>
            <title>Forensic Report</title>
            <style>
              body { font-family: sans-serif; line-height: 1.6; color: #333; }
              h1, h2, h3 { color: #111; }
              h1 { font-size: 2rem; border-bottom: 2px solid #eee; padding-bottom: 10px; margin-bottom: 20px; }
              h2 { font-size: 1.5rem; border-bottom: 1px solid #eee; padding-bottom: 8px; margin-top: 30px; }
              div { margin-bottom: 1rem; }
              p { margin: 0 0 10px 0; }
              .summary-card { background: #f9f9f9; border: 1px solid #eee; padding: 15px; border-radius: 5px; }
              .message-item { border-bottom: 1px solid #eee; padding: 10px 0; }
              .message-item:last-child { border-bottom: none; }
              .message-details { font-size: 0.9em; color: #666; }
              .message-text { font-family: monospace; background: #f0f0f0; padding: 10px; border-radius: 5px; white-space: pre-wrap; word-wrap: break-word; }
              .badge { display: inline-block; padding: 2px 8px; border-radius: 12px; font-size: 0.8em; }
              .approved { background-color: #e6f7e6; color: #006400; }
              .rejected { background-color: #fde6e6; color: #9a0000; }
              .pending { background-color: #fffbe6; color: #8a6d3b; }
            </style>
          </head>
          <body>
            <h1>ChatSentry Forensic Report</h1>
            ${reportHtml}
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const statusClasses = {
    approved: "approved",
    rejected: "rejected",
    pending: "pending",
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Forensic Report</DialogTitle>
          <DialogDescription>
            A detailed summary of the chat analysis.
          </DialogDescription>
        </DialogHeader>

        <div
          ref={reportContentRef}
          className="max-h-[60vh] overflow-y-auto p-4"
        >
          <div>
            <h2>Analysis Summary</h2>
            <div className="summary-card">
              <p>{analysisResult.summary}</p>
            </div>
          </div>

          <div>
            <h2>Flagged Messages (${analysisResult.flaggedMessages.length})</h2>
            <div>
              {analysisResult.flaggedMessages.map((msg) => (
                <div key={msg.id} className="message-item">
                  <div className="message-details">
                    <span>
                      <strong>User:</strong> {msg.user}
                    </span>{" "}
                    |{" "}
                    <span>
                      <strong>Timestamp:</strong> {format(msg.timestamp, "Pp")}
                    </span>{" "}
                    |{" "}
                    <span className={`badge ${statusClasses[msg.status]}`}>
                      {msg.status}
                    </span>
                  </div>
                  <p className="message-text">{msg.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={handlePrint}>Print Report</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
