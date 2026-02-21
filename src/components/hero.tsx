"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { getTotalVotes, categories } from "@/lib/data";

export function Hero({
  debateCount,
  totalVotes: totalVotesProp,
}: {
  debateCount?: number;
  totalVotes?: number;
}) {
  const [votesDisplayed, setVotesDisplayed] = useState(0);
  const totalVotes = totalVotesProp ?? getTotalVotes();
  const debates = debateCount ?? categories.length;

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = totalVotes / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= totalVotes) {
        setVotesDisplayed(totalVotes);
        clearInterval(timer);
      } else {
        setVotesDisplayed(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [totalVotes]);

  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden px-6 pt-14">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="font-mono text-[30vw] font-bold text-primary/[0.02] leading-none anim-drift">
          2
        </span>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          {/* Left — text */}
          <div>
            <div className="anim-fade-up">
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-6">
                Decision compression engine
              </p>
            </div>

            <h1 className="anim-fade-up delay-1 font-mono text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
              The internet gives you{" "}
              <span className="line-through decoration-2 text-muted-foreground/40">
                1000
              </span>{" "}
              options.
              <br />
              <span className="relative">
                We give you{" "}
                <span className="relative inline-block">
                  two
                  <span className="absolute -bottom-1 left-0 right-0 h-1 bg-primary" />
                </span>
                .
              </span>
            </h1>

            <p className="anim-fade-up delay-2 mt-8 text-base text-muted-foreground max-w-sm leading-relaxed">
              We gather the data. The community votes. You get the best two
              in any category. Stop researching. Start deciding.
            </p>

            <div className="anim-fade-up delay-3 mt-8 flex flex-col sm:flex-row items-start gap-3">
              <Button
                size="lg"
                className="font-mono text-sm tracking-wide px-8 h-12 cursor-pointer"
                onClick={() => {
                  document
                    .getElementById("categories")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore Categories
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="font-mono text-sm tracking-wide px-8 h-12 cursor-pointer"
                onClick={() => {
                  document
                    .getElementById("how-it-works")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                How It Works
              </Button>
            </div>

            <div className="anim-fade-up delay-4 mt-10 flex items-center gap-8 font-mono text-xs">
              <div>
                <div className="text-2xl font-bold tabular-nums">
                  {debates}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">
                  Debates
                </div>
              </div>
              <div className="w-px h-8 bg-border" />
              <div>
                <div className="text-2xl font-bold tabular-nums">
                  {votesDisplayed.toLocaleString()}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">
                  Votes
                </div>
              </div>
              <div className="w-px h-8 bg-border" />
              <div>
                <div className="text-2xl font-bold">2</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">
                  Always
                </div>
              </div>
            </div>
          </div>

          {/* Right — visual */}
          <div className="anim-fade-up delay-2 relative">
            <div className="relative">
              <div className="border-2 border-primary/20 p-8 relative bg-card">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-6">
                  For humans
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs font-bold w-4">01</span>
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-sm font-medium">Browse</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs font-bold w-4">02</span>
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-sm font-medium">Vote</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs font-bold w-4">03</span>
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-sm font-medium">Decide</span>
                  </div>
                </div>
              </div>

              <div className="border-2 border-primary p-8 bg-primary text-primary-foreground -mt-2 ml-4 relative">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-40 mb-6">
                  For AI agents
                </div>
                <div className="font-mono text-xs opacity-60">
                  <span className="opacity-50">GET</span>{" "}
                  /api/best-two
                </div>
                <div className="font-mono text-xs opacity-40 mt-2">
                  {"→ { two: [option_a, option_b] }"}
                </div>
                <div className="font-mono text-[10px] opacity-20 mt-4">
                  skip the research. consume the signal.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 anim-fade-in delay-5">
        <ArrowDown className="w-5 h-5 text-muted-foreground animate-bounce" />
      </div>
    </section>
  );
}
