"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function CategoryError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-background">
      <div className="text-center max-w-md">
        <div className="font-mono text-[12rem] font-bold leading-none text-primary/[0.03] select-none">
          !
        </div>
        <h1 className="font-mono text-xl font-bold tracking-tighter -mt-16">
          Something went wrong
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          We couldn&apos;t load this debate. It might be a temporary issue.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 font-mono text-xs border-2 border-border px-6 py-3 hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Try again
          </button>
          <Link
            href="/"
            className="font-mono text-xs text-muted-foreground underline hover:text-foreground transition-colors"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
