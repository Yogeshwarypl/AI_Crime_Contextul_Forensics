import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BarChart4 } from "lucide-react";

export default function AnalystPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
       <div className="flex items-center gap-4 mb-6">
        <BarChart4 className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">Analyst Dashboard</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome, Analyst</CardTitle>
          <CardDescription>This is the analyst dashboard. High-level statistics and data visualizations will be available here.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This section is under construction.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
