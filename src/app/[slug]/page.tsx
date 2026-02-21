import { notFound } from "next/navigation";
import Link from "next/link";
import { Brain, ArrowLeft, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AIChatButton } from "@/components/ai-chat";
import { CategoryVoteProvider } from "@/components/vote-button";

import { CategoryContent } from "@/components/category-content";
import { categories } from "@/lib/data";
import { getDebateBySlug, getVoteStatus } from "@/lib/debates";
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
  const [category, voteStatus] = await Promise.all([
    getDebateBySlug(slug),
    getVoteStatus(slug),
  ]);
  if (!category) notFound();

  const Icon = ICON_MAP[category.icon] || Brain;
  const sortedItems = [...category.items].sort((a, b) => b.votes - a.votes);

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

          <CategoryVoteProvider
            categorySlug={category.slug}
            initialItems={sortedItems}
            initialVotedItemId={voteStatus.votedItemId}
            initialRemaining={voteStatus.remaining}
            initialIsAuthenticated={voteStatus.isAuthenticated}
          >
            <CategoryContent categorySlug={category.slug} />
          </CategoryVoteProvider>
        </div>
      </div>

      <Footer />
      <AIChatButton />
    </main>
  );
}
