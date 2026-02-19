"use client";

import { Badge } from "@/components/ui/badge";
import { VoteButton } from "@/components/vote-button";
import { Item } from "@/lib/data";

interface DoublesDisplayProps {
  first: Item;
  second: Item;
}

export function DoublesDisplay({ first, second }: DoublesDisplayProps) {
  const totalVotes = first.votes + second.votes;
  const firstPct = Math.round((first.votes / totalVotes) * 100);
  const secondPct = 100 - firstPct;

  return (
    <div className="space-y-0">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DoubleCard item={first} rank={1} percentage={firstPct} />
        <DoubleCard item={second} rank={2} percentage={secondPct} />
      </div>

      <div className="relative h-2 bg-muted rounded-full overflow-hidden mt-4">
        <div
          className="absolute inset-y-0 left-0 bg-primary rounded-full transition-all duration-1000"
          style={{ width: `${firstPct}%` }}
        />
      </div>
      <div className="flex items-center justify-between py-2 font-mono text-[10px] text-muted-foreground">
        <span>{firstPct}%</span>
        <span className="uppercase tracking-widest">
          {totalVotes.toLocaleString()} total votes
        </span>
        <span>{secondPct}%</span>
      </div>
    </div>
  );
}

function DoubleCard({
  item,
  rank,
  percentage,
}: {
  item: Item;
  rank: number;
  percentage: number;
}) {
  return (
    <div className="border border-border p-6 sm:p-8 flex flex-col bg-card">
      <div className="flex items-start justify-between mb-4">
        <Badge
          variant={rank === 1 ? "default" : "outline"}
          className="font-mono text-[10px]"
        >
          {rank === 1 ? "A" : "B"}
        </Badge>
        <span className="font-mono text-3xl font-bold text-muted-foreground/10">
          {percentage}%
        </span>
      </div>

      <h3 className="font-mono text-xl sm:text-2xl font-bold tracking-tight mb-3">
        {item.name}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
        {item.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {item.strengths.map((s) => (
          <span
            key={s}
            className="text-[10px] font-mono px-2 py-0.5 border border-border text-muted-foreground"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between pt-4 border-t border-border">
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {item.votes.toLocaleString()}
        </span>
        <VoteButton itemId={item.id} categorySlug={item.category} />
      </div>
    </div>
  );
}
