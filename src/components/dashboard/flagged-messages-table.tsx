"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { FlaggedMessage } from "@/lib/types";
import {
  MoreHorizontal,
  CheckCircle,
  XCircle,
  ShieldAlert,
  MessageCircleWarning,
  Banknote,
  FileWarning,
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface FlaggedMessagesTableProps {
  messages: FlaggedMessage[];
  onUpdateStatus: (
    messageId: number,
    status: "approved" | "rejected"
  ) => void;
}

const categoryIcons = {
  Threat: <ShieldAlert className="h-4 w-4 text-red-500" />,
  Harassment: <MessageCircleWarning className="h-4 w-4 text-orange-500" />,
  Fraud: <Banknote className="h-4 w-4 text-yellow-500" />,
  Other: <FileWarning className="h-4 w-4 text-gray-500" />,
};

const statusColors = {
  pending: "bg-yellow-500/20 text-yellow-500",
  approved: "bg-green-500/20 text-green-500",
  rejected: "bg-red-500/20 text-red-500",
};

export function FlaggedMessagesTable({
  messages,
  onUpdateStatus,
}: FlaggedMessagesTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Flagged Content Review</CardTitle>
        <CardDescription>
          Review and take action on potentially harmful messages.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Message</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {messages.length > 0 ? (
                messages.map((msg) => (
                  <TableRow key={msg.id}>
                    <TableCell className="max-w-xs truncate font-mono text-sm">
                      {msg.message}
                    </TableCell>
                    <TableCell>{msg.user}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {categoryIcons[msg.category]}
                        <span>{msg.category}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {format(msg.timestamp, "Pp")}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn("capitalize", statusColors[msg.status])}
                      >
                        {msg.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem
                            onSelect={() => onUpdateStatus(msg.id, "approved")}
                          >
                            <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                            Approve
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() => onUpdateStatus(msg.id, "rejected")}
                          >
                            <XCircle className="mr-2 h-4 w-4 text-red-500" />
                            Reject
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No flagged messages found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
