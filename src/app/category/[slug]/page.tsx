import { notFound } from "next/navigation";
import Link from "next/link";
import { Brain, ArrowLeft, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DoublesDisplay } from "@/components/doubles-display";
import { AIChatButton } from "@/components/ai-chat";
import { VoteButton, VoteLimitIndicator } from "@/components/vote-button";
import { categories, getTopTwo, getRunnersUp } from "@/lib/data";
import { getDebateBySlug } from "@/lib/debates";
import { ICON_MAP } from "@/lib/icons";

export const dynamicParams = true;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getDebateBySlug(slug);
  if (!category) notFound();

  const [first, second] = getTopTwo(category);
  const runnersUp = getRunnersUp(category);
  const Icon = ICON_MAP[category.icon] || Brain;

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

          <div className="flex items-start gap-4 mb-2">
            <div className="w-11 h-11 bg-primary text-primary-foreground rounded-lg flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-mono text-3xl sm:text-4xl font-bold tracking-tighter">
                {category.name}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground max-w-lg">
                {category.description}
              </p>

              {category.source === "user" && (
                <div className="flex items-center gap-3 mt-2">
                  {category.creatorName && (
                    <span className="font-mono text-[10px] text-muted-foreground">
                      Created by {category.creatorName}
                    </span>
                  )}
                  {category.ipfsCid && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground border border-border px-1.5 py-0.5">
                      <ExternalLink className="w-2.5 h-2.5" />
                      IPFS
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between mt-6 mb-10">
            <div className="flex items-center gap-3 font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
              <span>{category.items.length} contenders</span>
              <span className="text-border">/</span>
              <span>
                {category.items
                  .reduce((s, i) => s + i.votes, 0)
                  .toLocaleString()}{" "}
                votes
              </span>
            </div>
            <VoteLimitIndicator />
          </div>

          <DoublesDisplay first={first} second={second} />

          {runnersUp.length > 0 && (
            <div className="mt-16">
              <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mb-4">
                Also in the running
              </h2>
              <div className="border-t border-border">
                {runnersUp.map((item, index) => (
                  <div
                    key={item.id}
                    className="border-b border-border py-4 flex items-center gap-4"
                  >
                    <span className="font-mono text-[10px] text-muted-foreground w-5 text-right shrink-0">
                      {String(index + 3).padStart(2, "0")}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <p className="text-xs text-muted-foreground truncate mt-0.5">
                        {item.description}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground shrink-0 tabular-nums">
                      {item.votes.toLocaleString()}
                    </span>
                    <VoteButton
                      itemId={item.id}
                      categorySlug={category.slug}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
      <AIChatButton />
    </main>
  );
}
