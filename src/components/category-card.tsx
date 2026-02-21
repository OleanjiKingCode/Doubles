import Link from "next/link";
import { ArrowUpRight, Brain } from "lucide-react";
import { getTopTwo, type UnifiedCategory } from "@/lib/data";
import { ICON_MAP } from "@/lib/icons";

export function CategoryCard({
  category,
  index,
}: {
  category: UnifiedCategory;
  index: number;
}) {
  const [first, second] = getTopTwo(category);
  const totalVotes = first.votes + second.votes;
  const pct = totalVotes > 0 ? Math.round((first.votes / totalVotes) * 100) : 50;
  const Icon = ICON_MAP[category.icon] || Brain;

  return (
    <Link
      href={`/category/${category.slug}`}
      className={`group block border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer bg-card anim-fade-up delay-${index + 3}`}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="w-9 h-9 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">
            <Icon className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            {category.source === "user" && (
              <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground border border-border px-1.5 py-0.5">
                Community
              </span>
            )}
            <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
        </div>

        <h3 className="font-mono text-sm font-bold uppercase tracking-wider">
          {category.name}
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          {category.items.length} contenders
        </p>

        <div className="mt-6 space-y-3">
          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium truncate pr-2">
                {first.name}
              </span>
              <span className="font-mono text-[10px] text-muted-foreground shrink-0">
                {pct}%
              </span>
            </div>
            <div className="mt-1.5 h-[3px] bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium truncate pr-2">
                {second.name}
              </span>
              <span className="font-mono text-[10px] text-muted-foreground shrink-0">
                {100 - pct}%
              </span>
            </div>
            <div className="mt-1.5 h-[3px] bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary/30 rounded-full transition-all duration-700"
                style={{ width: `${100 - pct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border px-6 py-3 flex items-center justify-between">
        <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
          {category.items
            .reduce((s, i) => s + i.votes, 0)
            .toLocaleString()}{" "}
          votes
        </span>
        <span className="font-mono text-[10px] text-muted-foreground group-hover:text-foreground transition-colors">
          View &rarr;
        </span>
      </div>
    </Link>
  );
}
