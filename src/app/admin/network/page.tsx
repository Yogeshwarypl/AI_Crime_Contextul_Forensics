import { NetworkGraph } from "@/components/admin/network-graph";
import { Network } from "lucide-react";

const placeholderUsers = ["Alice", "Bob", "Charlie", "Dave", "Eve", "Frank", "Chloe", "Ben"];
const placeholderConnections = [
  { source: "Alice", target: "Bob" },
  { source: "Alice", target: "Charlie" },
  { source: "Bob", target: "Dave" },
  { source: "Charlie", target: "Dave" },
  { source: "Eve", target: "Frank" },
  { source: "Frank", target: "Chloe" },
  { source: "Chloe", target: "Ben" },
  { source: "Ben", target: "Eve" },
  { source: "Alice", target: "Eve" },
];

export default function NetworkPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex items-center gap-4 mb-8">
        <Network className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">Crime Network Analysis</h1>
      </div>
      <p className="text-muted-foreground mb-6">
        Visualize connections between users based on their interactions in chat logs. This helps identify clusters and key communicators. This dashboard currently uses placeholder data.
      </p>
      <NetworkGraph users={placeholderUsers} connections={placeholderConnections} />
    </div>
  );
}
