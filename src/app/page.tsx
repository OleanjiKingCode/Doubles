import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Ticker } from "@/components/ticker";
import { DebatesSection } from "@/components/debates-section";
import { HowItWorks } from "@/components/how-it-works";
import { ComingSoon } from "@/components/coming-soon";
import { Footer } from "@/components/footer";
import { AIChatButton } from "@/components/ai-chat";
import { getAllDebates } from "@/lib/debates";

export const dynamic = "force-dynamic";

export default async function Home() {
  const allDebates = await getAllDebates();
  const totalVotes = allDebates.reduce(
    (sum, d) => sum + d.items.reduce((s, i) => s + i.votes, 0),
    0
  );

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero debateCount={allDebates.length} totalVotes={totalVotes} />

      <Ticker />

      <DebatesSection debates={allDebates} />

      <HowItWorks />
      <ComingSoon />

      {/* Humans vote. AI consume. — homepage only statement */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20 sm:py-28 text-center">
          <p className="font-mono text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.1]">
            Humans{" "}
            <span className="text-muted-foreground/40">vote.</span>
            <br />
            AI{" "}
            <span className="relative inline-block">
              consume
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-primary" />
            </span>
            .
          </p>
        </div>
      </section>

      <Footer />
      <AIChatButton />
    </main>
  );
}
