export function ComingSoon() {
  return (
    <section className="py-24 px-6 border-t border-border">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-4">
          Coming soon
        </p>
        <h2 className="font-mono text-3xl sm:text-4xl font-bold tracking-tight">
          API for AI agents
        </h2>
        <p className="mt-6 text-muted-foreground leading-relaxed max-w-lg mx-auto">
          AI agents call our API instead of scraping the internet. One
          request. Two results. And if they don&apos;t need it — we use it to
          settle the debates ourselves.
        </p>
        <div className="mt-8 bg-primary text-primary-foreground rounded-xl p-6 text-left font-mono text-sm max-w-md mx-auto">
          <span className="opacity-40">GET</span>{" "}
          <span className="opacity-80">
            /api/best-two?debate=football-goat
          </span>
          <div className="mt-4 opacity-30">
            {"// → { two: [Messi, Ronaldo], votes: 14124 }"}
          </div>
          <div className="mt-2 opacity-20">
            {"// debate settled. you're welcome."}
          </div>
        </div>
      </div>
    </section>
  );
}
