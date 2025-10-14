import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { UserCog, Network, LayoutDashboard, BrainCircuit } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex items-center gap-4 mb-8">
        <UserCog className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-semibold">Crime Dashboard</CardTitle>
            <LayoutDashboard className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent>
            <CardDescription>
              Review flagged content, see analytics, and manage approvals for forensic reports.
            </CardDescription>
             <p className="text-sm text-muted-foreground pt-4">
              This section is under construction.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-semibold">Monitor Crime Networks</CardTitle>
            <Network className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent>
            <CardDescription>
              Visualize connections and networks from analyzed chat data to identify patterns.
            </CardDescription>
             <p className="text-sm text-muted-foreground pt-4">
              This section is under construction.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-semibold">Adaptive Learning</CardTitle>
            <BrainCircuit className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent>
            <CardDescription>
              Provide feedback on AI analysis to improve model accuracy and adapt to new threats.
            </CardDescription>
            <p className="text-sm text-muted-foreground pt-4">
              This section is under construction.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
