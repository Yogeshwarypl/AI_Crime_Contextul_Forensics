
"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, X, ShieldAlert, MessageCircleWarning, Banknote, FileWarning } from "lucide-react";
import type { FeedbackMessage, FlaggedMessageCategory } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const categories: FlaggedMessageCategory[] = ["Threat", "Harassment", "Fraud", "Other"];

const categoryIcons = {
  Threat: <ShieldAlert className="h-4 w-4 text-red-500" />,
  Harassment: <MessageCircleWarning className="h-4 w-4 text-orange-500" />,
  Fraud: <Banknote className="h-4 w-4 text-yellow-500" />,
  Other: <FileWarning className="h-4 w-4 text-gray-500" />,
};


interface FeedbackTableProps {
  initialData: FeedbackMessage[];
}

export function FeedbackTable({ initialData }: FeedbackTableProps) {
  const [data, setData] = useState<FeedbackMessage[]>(initialData);
  const { toast } = useToast();
  
  const handleCategoryChange = (id: string, newCategory: FlaggedMessageCategory) => {
    setData(currentData =>
      currentData.map(item =>
        item.id === id ? { ...item, predictedCategory: newCategory, isCorrect: item.originalCategory === newCategory } : item
      )
    );
  };
  
  const handleSubmitFeedback = () => {
    console.log("Submitting feedback:", data);
    toast({
      title: "Feedback Submitted",
      description: "Thank you for helping improve the AI model's accuracy.",
    });
  };

  const accuracy = (data.filter(item => item.isCorrect).length / data.length) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Model Feedback</CardTitle>
        <div className="flex justify-between items-center">
          <CardDescription>
            Correct any misclassifications made by the AI.
          </CardDescription>
           <div className="text-right">
             <p className="text-sm font-medium">Current Accuracy</p>
             <p className={cn("text-2xl font-bold", accuracy > 75 ? "text-green-500" : "text-orange-500")}>
               {accuracy.toFixed(1)}%
             </p>
           </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Message</TableHead>
                <TableHead>Original Category</TableHead>
                <TableHead>Predicted Category</TableHead>
                <TableHead className="text-center">Correct?</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-sm max-w-md truncate">{item.message}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {categoryIcons[item.originalCategory]} {item.originalCategory}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Select
                      value={item.predictedCategory}
                      onValueChange={(value: FlaggedMessageCategory) => handleCategoryChange(item.id, value)}
                    >
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat} value={cat}>
                             <div className="flex items-center gap-2">
                              {categoryIcons[cat]} {cat}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={item.isCorrect ? "default" : "destructive"} className={cn(item.isCorrect ? "bg-green-500/20 text-green-600" : "bg-red-500/20 text-red-600")}>
                      {item.isCorrect ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button onClick={handleSubmitFeedback}>Submit Feedback</Button>
      </CardFooter>
    </Card>
  );
}
