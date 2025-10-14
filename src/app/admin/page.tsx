import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { UserCog } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex items-center gap-4 mb-6">
        <UserCog className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome, Admin</CardTitle>
          <CardDescription>This is the admin dashboard. Functionality for user management and system settings will be available here.</CardDescription>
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
