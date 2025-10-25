"use client";

import { useState, useMemo } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface NetworkGraphProps {
  users: string[];
  connections: { source: string; target: string }[];
}

interface UserPosition {
  x: number;
  y: number;
  name: string;
}

export function NetworkGraph({ users, connections }: NetworkGraphProps) {
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  const userPositions = useMemo(() => {
    const positions: UserPosition[] = [];
    const radius = 200;
    const centerX = 250;
    const centerY = 250;
    const angleStep = (2 * Math.PI) / users.length;

    users.forEach((user, index) => {
      positions.push({
        x: centerX + radius * Math.cos(angleStep * index - Math.PI / 2),
        y: centerY + radius * Math.sin(angleStep * index - Math.PI / 2),
        name: user,
      });
    });
    return positions;
  }, [users]);

  const userMap = useMemo(() => {
    return new Map(userPositions.map(p => [p.name, p]));
  }, [userPositions]);

  const handleUserClick = (userName: string) => {
    setSelectedUser(selectedUser === userName ? null : userName);
  };

  const getLineColor = (source: string, target: string) => {
    if (!selectedUser) return "stroke-muted-foreground/30";
    if (source === selectedUser || target === selectedUser) return "stroke-primary";
    return "stroke-muted-foreground/10";
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Connection Graph</CardTitle>
        <CardDescription>Click on a user to highlight their connections.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative flex items-center justify-center h-[500px] w-full">
          <svg width="500" height="500" className="absolute top-0 left-0">
            <g>
              {connections.map((conn, index) => {
                const sourcePos = userMap.get(conn.source);
                const targetPos = userMap.get(conn.target);
                if (sourcePos && targetPos) {
                  return (
                    <line
                      key={index}
                      x1={sourcePos.x}
                      y1={sourcePos.y}
                      x2={targetPos.x}
                      y2={targetPos.y}
                      className={cn("transition-all duration-300", getLineColor(conn.source, conn.target))}
                      strokeWidth={selectedUser && (conn.source === selectedUser || conn.target === selectedUser) ? 2 : 1}
                    />
                  );
                }
                return null;
              })}
            </g>
          </svg>
          {userPositions.map((pos) => (
            <div
              key={pos.name}
              className="absolute group"
              style={{
                left: `${pos.x}px`,
                top: `${pos.y}px`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <Avatar
                className={cn(
                  "h-12 w-12 border-2 transition-all duration-300 cursor-pointer",
                   selectedUser === pos.name ? "border-primary scale-110" : "border-muted",
                   selectedUser && selectedUser !== pos.name ? "opacity-50" : "opacity-100"
                )}
                onClick={() => handleUserClick(pos.name)}
              >
                <AvatarFallback className="text-lg">
                  {pos.name.substring(0, 2)}
                </AvatarFallback>
              </Avatar>
               <span className="absolute left-1/2 -translate-x-1/2 mt-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 px-2 py-1 rounded-md">
                {pos.name}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
