import Link from "next/link";

export default function CategoryNotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-background">
      <div className="text-center max-w-md">
        <div className="font-mono text-[12rem] font-bold leading-none text-primary/[0.03] select-none">
          ?
        </div>
        <h1 className="font-mono text-xl font-bold tracking-tighter -mt-16">
          Debate not found
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          This debate doesn&apos;t exist or may have been removed.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-block font-mono text-xs border-2 border-border px-6 py-3 hover:bg-primary hover:text-primary-foreground transition-all"
          >
            Browse debates
          </Link>
          <Link
            href="/create"
            className="font-mono text-xs text-muted-foreground underline hover:text-foreground transition-colors"
          >
            Create one
          </Link>
        </div>
      </div>
    </main>
  );
}
