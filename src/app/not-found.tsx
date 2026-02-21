import Link from "next/link";
import { Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-background">
      <div className="text-center max-w-md">
        <div className="font-mono text-[15rem] font-bold leading-none text-primary/[0.03] select-none">
          2
        </div>
        <h1 className="font-mono text-xl font-bold tracking-tighter -mt-20">
          Not one of the two.
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          This page doesn&apos;t exist. Maybe what you&apos;re looking for is in
          one of the debates.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-block font-mono text-xs border-2 border-border px-6 py-3 hover:bg-primary hover:text-primary-foreground transition-all"
          >
            Back to DOUBLES
          </Link>
          <Link
            href="/search"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground underline hover:text-foreground transition-colors"
          >
            <Search className="w-3 h-3" />
            Search
          </Link>
        </div>
      </div>
    </main>
  );
}
