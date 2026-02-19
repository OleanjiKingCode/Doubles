import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { CategoryCard } from "@/components/category-card";
import { Ticker } from "@/components/ticker";
import { HowItWorks } from "@/components/how-it-works";
import { ComingSoon } from "@/components/coming-soon";
import { Footer } from "@/components/footer";
import { AIChatButton } from "@/components/ai-chat";
import { categories } from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />

      <Ticker />

      <section id="categories" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-2">
                Live debates
              </p>
              <h2 className="font-mono text-2xl sm:text-3xl font-bold tracking-tighter">
                The top two. Always.
              </h2>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest hidden sm:block">
              {categories.length} debates
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category, i) => (
              <CategoryCard key={category.slug} category={category} index={i} />
            ))}
          </div>
        </div>
      </section>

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
