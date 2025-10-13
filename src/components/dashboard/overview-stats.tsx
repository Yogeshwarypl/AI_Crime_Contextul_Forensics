import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  MessagesSquare,
  ShieldAlert,
  Users,
  Calendar,
} from "lucide-react";
import type { OverviewStats as OverviewStatsType } from "@/lib/types";

interface OverviewStatsProps {
  stats: OverviewStatsType;
}

export function OverviewStats({ stats }: OverviewStatsProps) {
  const { totalMessages, flaggedMessagesCount, users, period } = stats;

  const statItems = [
    {
      title: "Total Messages",
      value: totalMessages.toLocaleString(),
      icon: <MessagesSquare className="h-6 w-6 text-muted-foreground" />,
    },
    {
      title: "Flagged Messages",
      value: flaggedMessagesCount.toLocaleString(),
      icon: <ShieldAlert className="h-6 w-6 text-muted-foreground" />,
    },
    {
      title: "Unique Users",
      value: users.toLocaleString(),
      icon: <Users className="h-6 w-6 text-muted-foreground" />,
    },
    {
      title: "Analysis Period",
      value: period,
      icon: <Calendar className="h-6 w-6 text-muted-foreground" />,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statItems.map((item) => (
        <Card key={item.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            {item.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
