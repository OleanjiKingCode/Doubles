export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground mb-4">
              Two interfaces
            </p>
            <h2 className="font-mono text-3xl sm:text-4xl font-bold tracking-tighter leading-tight">
              One system.
              <br />
              Two consumers.
            </h2>
          </div>

          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 border-2 border-primary flex items-center justify-center font-mono text-xs font-bold">
                  H
                </div>
                <h3 className="font-mono text-sm font-bold uppercase tracking-wider">
                  For Humans
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed pl-11">
                Browse debates. See the current top two. Cast your vote.
                50 per day, sign in with Google or X. Your votes shape the
                ranking. You&apos;re not comparing specs — you&apos;re
                choosing what matters.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-mono text-xs font-bold">
                  A
                </div>
                <h3 className="font-mono text-sm font-bold uppercase tracking-wider">
                  For AI Agents
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed pl-11">
                One API call. Two results. Human-validated signal without
                scraping Reddit, parsing YouTube, or burning tokens on
                research. The ranking oracle for autonomous decision-making.
              </p>
              <div className="mt-4 ml-11 bg-primary text-primary-foreground font-mono text-xs p-4 rounded-lg">
                <div>
                  <span className="opacity-30">GET</span>{" "}
                  <span className="opacity-70">
                    /api/best-two?debate=ai-models
                  </span>
                </div>
                <div className="opacity-30 mt-2">
                  {"// → save your agent 10,000 tokens"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
