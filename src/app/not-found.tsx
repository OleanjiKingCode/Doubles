import Link from "next/link";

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
          This page doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-block mt-8 font-mono text-xs border-2 border-border px-6 py-3 hover:bg-primary hover:text-primary-foreground transition-all"
        >
          Back to DOUBLES
        </Link>
      </div>
    </main>
  );
}
