
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BarChart, LineChart, PieChart, Users, FileText, ShieldAlert } from "lucide-react";
import { OverviewStats } from "@/components/dashboard/overview-stats";
import { CategoryChart } from "@/components/dashboard/category-chart";
import type { CategoryData, OverviewStats as OverviewStatsType } from "@/lib/types";

// Placeholder data for the analyst dashboard
const placeholderOverviewStats: OverviewStatsType = {
  totalMessages: 15420,
  flaggedMessagesCount: 890,
  users: 350,
  period: "Last 90 days",
};

const placeholderCategoryData: CategoryData = [
    { name: "Threat", value: 250, fill: "hsl(var(--chart-5))" },
    { name: "Harassment", value: 400, fill: "hsl(var(--chart-3))" },
    { name: "Fraud", value: 150, fill: "hsl(var(--chart-4))" },
    { name: "Other", value: 90, fill: "hsl(var(--chart-2))" },
];

export default function AnalystPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex items-center gap-4 mb-8">
        <BarChart className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">Analyst Dashboard</h1>
      </div>
      <p className="text-muted-foreground mb-6">
        High-level statistics, trends, and patterns from all analyzed data. This dashboard currently uses placeholder data.
      </p>

      <div className="grid gap-6">
        <OverviewStats stats={placeholderOverviewStats} />
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="lg:col-span-2">
                <CardHeader>
                <CardTitle>Trends Over Time</CardTitle>
                <CardDescription>
                    Flagged messages trend over the last 90 days.
                </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center h-[250px]">
                    <div className="text-center text-muted-foreground">
                        <LineChart className="h-12 w-12 mx-auto mb-2" />
                        <p>Trend chart coming soon.</p>
                    </div>
                </CardContent>
            </Card>
            <CategoryChart data={placeholderCategoryData} />
        </div>

         <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                <CardTitle>User Activity</CardTitle>
                <CardDescription>
                    Metrics on user engagement and reports.
                </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center h-[200px]">
                     <div className="text-center text-muted-foreground">
                        <Users className="h-12 w-12 mx-auto mb-2" />
                        <p>User activity stats coming soon.</p>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                <CardTitle>Report Generation Stats</CardTitle>
                <CardDescription>
                    Analysis of generated forensic reports.
                </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center h-[200px]">
                    <div className="text-center text-muted-foreground">
                        <FileText className="h-12 w-12 mx-auto mb-2" />
                        <p>Report generation stats coming soon.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
