"use client";

import { useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Plus, SearchX } from "lucide-react";
import { SearchBar } from "@/components/search-bar";
import { CategoryCard } from "@/components/category-card";
import type { UnifiedCategory } from "@/lib/data";

export function DebatesSection({ debates }: { debates: UnifiedCategory[] }) {
  const { data: session } = useSession();
  const [filtered, setFiltered] = useState(debates);
  const [hasQuery, setHasQuery] = useState(false);

  const handleFilter = useCallback(
    (results: UnifiedCategory[], query: string) => {
      setFiltered(results);
      setHasQuery(query.trim().length > 0);
    },
    []
  );

  return (
    <section id="categories" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-2">
              Live debates
            </p>
            <h2 className="font-mono text-2xl sm:text-3xl font-bold tracking-tighter">
              The top two. Always.
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest hidden sm:block">
              {debates.length} debates
            </span>
            {session && (
              <Link
                href="/create"
                className="flex items-center gap-1.5 text-xs font-mono border border-border px-3 py-1.5 hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Plus className="w-3 h-3" />
                Create
              </Link>
            )}
          </div>
        </div>

        <SearchBar debates={debates} onFilter={handleFilter} />

        {filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filtered.map((debate, i) => (
              <CategoryCard key={debate.slug} category={debate} index={i} />
            ))}
          </div>
        )}

        {filtered.length === 0 && hasQuery && (
          <div className="text-center py-16">
            <SearchX className="w-8 h-8 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-mono text-sm font-bold">No debates found</h3>
            <p className="text-xs text-muted-foreground mt-2 max-w-xs mx-auto">
              Try a different search or{" "}
              <Link href="/search" className="underline hover:text-foreground">
                use the full search page
              </Link>
              .
            </p>
          </div>
        )}

        {debates.length === 0 && !hasQuery && (
          <div className="text-center py-16">
            <div className="font-mono text-6xl font-bold text-primary/[0.06] select-none mb-4">
              0
            </div>
            <h3 className="font-mono text-sm font-bold">No debates yet</h3>
            <p className="text-xs text-muted-foreground mt-2 max-w-xs mx-auto">
              Be the first to{" "}
              <Link href="/create" className="underline hover:text-foreground">
                create a debate
              </Link>{" "}
              for the community.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
