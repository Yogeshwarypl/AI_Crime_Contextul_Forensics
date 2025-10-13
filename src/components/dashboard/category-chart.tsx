"use client";
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import type { CategoryData } from "@/lib/types";

interface CategoryChartProps {
  data: CategoryData;
}

export function CategoryChart({ data }: CategoryChartProps) {
  const hasData = data.some(item => item.value > 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Flagged Categories</CardTitle>
        <CardDescription>
          Distribution of flagged messages by category.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] w-full">
          {hasData ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip
                  cursor={{ fill: "hsl(var(--accent))" }}
                  contentStyle={{
                    background: "hsl(var(--background))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                />
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          ) : (
             <div className="flex h-full w-full items-center justify-center">
                <p className="text-muted-foreground">No flagged messages to display.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
