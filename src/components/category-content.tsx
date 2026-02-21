"use client";

import { DoublesDisplay } from "@/components/doubles-display";
import { VoteButton, VoteLimitIndicator, useCategoryVote } from "@/components/vote-button";

export function CategoryContent({ categorySlug }: { categorySlug: string }) {
  const { items } = useCategoryVote();

  const first = items[0];
  const second = items[1];
  const runnersUp = items.slice(2);
  const totalVotes = items.reduce((s, i) => s + i.votes, 0);

  return (
    <>
      <div className="flex items-center justify-between mt-6 mb-10">
        <div className="flex items-center gap-3 font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
          <span>{items.length} contenders</span>
          <span className="text-border">/</span>
          <span>{totalVotes.toLocaleString()} votes</span>
        </div>
        <VoteLimitIndicator />
      </div>

      <DoublesDisplay first={first} second={second} />

      {runnersUp.length > 0 && (
        <div className="mt-16">
          <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Also in the running
          </h2>
          <div className="border-t border-border">
            {runnersUp.map((item, index) => (
              <div
                key={item.id}
                className="border-b border-border py-4 flex items-center gap-4"
              >
                <span className="font-mono text-[10px] text-muted-foreground w-5 text-right shrink-0">
                  {String(index + 3).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm">{item.name}</h4>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {item.description}
                  </p>
                </div>
                <span className="font-mono text-[10px] text-muted-foreground shrink-0 tabular-nums">
                  {item.votes.toLocaleString()}
                </span>
                <VoteButton
                  itemId={item.id}
                  categorySlug={categorySlug}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
