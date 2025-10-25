
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserCog, Network, LayoutDashboard, BrainCircuit, ArrowRight } from "lucide-react";
import Link from "next/link";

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
            <Link href="/analyst">
              <Button variant="outline" className="mt-4">
                View Analytics <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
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
            <Link href="/admin/network">
               <Button variant="outline" className="mt-4">
                View Network <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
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
            <Link href="/admin/feedback">
              <Button variant="outline" className="mt-4">
                Provide Feedback <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
