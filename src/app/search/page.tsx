"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, X, ArrowLeft, Loader2 } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CategoryCard } from "@/components/category-card";
import type { UnifiedCategory } from "@/lib/data";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<UnifiedCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const inputRef = useRef<HTMLInputElement>(null);

  const performSearch = useCallback(async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) {
      setResults([]);
      setSearched(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/debates?q=${encodeURIComponent(trimmed)}`);
      if (!res.ok) throw new Error("Search failed");
      const data = await res.json();
      setResults(data.debates ?? []);
      setSearched(true);
    } catch {
      setError("Something went wrong. Please try again.");
      setResults([]);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  }, []);

  // Search on initial load if ?q= is present
  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Debounced search on input
  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      performSearch(query);
    }, 300);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [query, performSearch]);

  // Auto-focus input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors mb-10 uppercase tracking-wider"
          >
            <ArrowLeft className="w-3 h-3" />
            Back
          </Link>

          <div className="mb-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-2">
              Find debates
            </p>
            <h1 className="font-mono text-3xl sm:text-4xl font-bold tracking-tighter">
              Search
            </h1>
          </div>

          {/* Search input */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search debates, contenders..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-12 bg-card border-2 border-border font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery("");
                  setResults([]);
                  setSearched(false);
                  inputRef.current?.focus();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div className="text-center py-20">
              <div className="font-mono text-6xl font-bold text-primary/[0.06] select-none mb-4">
                !
              </div>
              <p className="font-mono text-sm text-muted-foreground">
                {error}
              </p>
              <button
                onClick={() => performSearch(query)}
                className="mt-4 font-mono text-xs text-muted-foreground underline hover:text-foreground cursor-pointer"
              >
                Try again
              </button>
            </div>
          )}

          {/* Results */}
          {!loading && !error && searched && results.length > 0 && (
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
                {results.length} result{results.length !== 1 ? "s" : ""}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.map((debate, i) => (
                  <CategoryCard key={debate.slug} category={debate} index={i} />
                ))}
              </div>
            </div>
          )}

          {/* Empty — searched but nothing found */}
          {!loading && !error && searched && results.length === 0 && (
            <div className="text-center py-20">
              <div className="font-mono text-8xl font-bold text-primary/[0.06] select-none leading-none">
                0
              </div>
              <h2 className="font-mono text-sm font-bold mt-4">
                No debates found
              </h2>
              <p className="text-xs text-muted-foreground mt-2 max-w-xs mx-auto">
                Nothing matches &ldquo;{query.trim()}&rdquo;. Try a different
                search or{" "}
                <Link href="/create" className="underline hover:text-foreground">
                  create a new debate
                </Link>
                .
              </p>
            </div>
          )}

          {/* Empty — no query yet */}
          {!loading && !error && !searched && (
            <div className="text-center py-20">
              <div className="font-mono text-8xl font-bold text-primary/[0.06] select-none leading-none">
                ?
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Type to search across all debates and contenders.
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
