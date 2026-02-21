import { createClient } from "@supabase/supabase-js";
import { PinataSDK } from "pinata";
import { config } from "dotenv";

// Load .env.local (higher priority), then .env
config({ path: ".env.local" });
config({ path: ".env" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const pinataJwt = process.env.PINATA_JWT;
const pinataGateway = process.env.PINATA_GATEWAY;

if (!supabaseUrl || !serviceKey) {
  console.error("Missing Supabase env vars");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey);

// All seed categories from data.ts
const categories = [
  {
    slug: "ai-models",
    name: "AI Models",
    description: "Too many models, too many wrappers. Here are the two that matter right now.",
    icon: "Brain",
    items: [
      { name: "GPT-4o", id: "gpt-4o", description: "Handles everything — code, vision, voice. The swiss army knife that just works when you need reliability.", strengths: ["Best all-rounder", "Multimodal native", "Huge ecosystem", "Fast responses"] },
      { name: "Claude 3.5 Sonnet", id: "claude-sonnet", description: "Writes code like a senior engineer and follows instructions like it actually reads them.", strengths: ["Superior coding", "Follows nuance", "200K context", "Honest responses"] },
      { name: "Gemini 2.0 Flash", id: "gemini-pro", description: "Google's fastest model.", strengths: ["Blazing fast", "Free tier", "Google integration", "Long context"] },
      { name: "Llama 3.3 70B", id: "llama-3", description: "Open source champion.", strengths: ["Open source", "Run locally", "Fine-tunable", "No vendor lock-in"] },
      { name: "DeepSeek V3", id: "deepseek-v3", description: "The dark horse that shocked everyone.", strengths: ["Incredible value", "Math & coding", "Open weights", "MoE architecture"] },
      { name: "Mistral Large", id: "mistral-large", description: "European AI at its finest.", strengths: ["Multilingual", "Strong reasoning", "EU-based", "Competitive pricing"] },
      { name: "Grok 2", id: "grok-2", description: "xAI's real-time model with live internet access.", strengths: ["Real-time data", "Unfiltered", "Fast inference", "X integration"] },
    ],
  },
  {
    slug: "big-three",
    name: "Big Three",
    description: "Which trio IS the Big Three? Everyone has a different answer. Vote for the combination you ride for.",
    icon: "Swords",
    items: [
      { name: "One Piece, Naruto, Bleach", id: "op-naruto-bleach", description: "The original Big Three.", strengths: ["The OG trio", "Shonen Jump era", "Global cultural impact", "Defined a generation"] },
      { name: "Dragon Ball Z, One Piece, Naruto", id: "dbz-op-naruto", description: "Swap Bleach for Goku.", strengths: ["Goku is Goku", "DBZ opened the door", "Bigger global reach", "OG anime gateway"] },
      { name: "One Piece, Naruto, Attack on Titan", id: "op-naruto-aot", description: "Bleach fell off, AOT took its spot.", strengths: ["AOT revived anime", "Modern classic", "Mainstream crossover", "Complete story"] },
      { name: "Dragon Ball Z, One Piece, Bleach", id: "dbz-op-bleach", description: "Naruto had too much filler.", strengths: ["No filler argument", "DBZ legacy", "Bleach's comeback", "Power trio"] },
      { name: "Jujutsu Kaisen, Demon Slayer, Chainsaw Man", id: "jjk-ds-csm", description: "The new gen Big Three.", strengths: ["New gen dominance", "Peak animation", "Current relevance", "Fresh energy"] },
      { name: "Dragon Ball Z, Naruto, Bleach", id: "dbz-naruto-bleach", description: "One Piece is too long.", strengths: ["DBZ is the foundation", "Naruto emotion", "Bleach style", "Classic lineup"] },
    ],
  },
  {
    slug: "football-goat",
    name: "Football GOAT",
    description: "The argument that never ends. Ronaldo or Messi? Here's what the people actually think.",
    icon: "Trophy",
    items: [
      { name: "Lionel Messi", id: "messi", description: "8 Ballon d'Ors. World Cup winner.", strengths: ["8 Ballon d'Ors", "World Cup winner", "All-time top scorer", "Beautiful football"] },
      { name: "Cristiano Ronaldo", id: "ronaldo", description: "5 Ballon d'Ors. 900+ career goals.", strengths: ["900+ goals", "5 leagues dominated", "Physical peak", "Clutch performer"] },
      { name: "Ronaldo Nazario (R9)", id: "r9", description: "The original Ronaldo.", strengths: ["Most talented ever", "Il Fenomeno", "2002 World Cup", "Pre-injury peak"] },
      { name: "Diego Maradona", id: "maradona", description: "The Hand of God.", strengths: ["Hand of God", "Single-handed WC", "Napoli legend", "Pure genius"] },
      { name: "Pelé", id: "pele", description: "Three World Cups. 1000+ goals.", strengths: ["3 World Cups", "1000+ goals", "The original king", "Global ambassador"] },
      { name: "Zinedine Zidane", id: "zidane", description: "The most elegant footballer to ever live.", strengths: ["Most elegant", "CL volley", "Big game player", "France legend"] },
    ],
  },
  {
    slug: "tv-shows",
    name: "TV Shows",
    description: "Everyone's got an opinion. Too many 'greatest of all time' lists. Here are the two that actually hold up.",
    icon: "Tv",
    items: [
      { name: "Game of Thrones", id: "game-of-thrones", description: "The show that made the entire planet stop on Sunday nights.", strengths: ["Cultural phenomenon", "World building", "Ensemble cast", "Peak television"] },
      { name: "Breaking Bad", id: "breaking-bad", description: "A chemistry teacher becomes a drug lord.", strengths: ["Perfect ending", "Character arc", "Zero filler", "Cranston's performance"] },
      { name: "The Wire", id: "the-wire", description: "The show critics call the best ever made.", strengths: ["Most realistic", "Social commentary", "Deep characters", "Critics' GOAT"] },
      { name: "The Sopranos", id: "sopranos", description: "The show that started the golden age of TV.", strengths: ["Started golden age", "Gandolfini", "Psychology depth", "Cultural impact"] },
      { name: "Better Call Saul", id: "better-call-saul", description: "The prequel that might be better than Breaking Bad.", strengths: ["Slow burn master", "Odenkirk", "Character study", "Worthy prequel"] },
      { name: "Stranger Things", id: "stranger-things", description: "80s nostalgia meets supernatural horror.", strengths: ["Nostalgia", "Great cast", "Soundtrack", "Netflix flagship"] },
    ],
  },
  {
    slug: "cars",
    name: "Cars",
    description: "Gas, electric, hybrid — too many versions of everything. Here are the two people actually want.",
    icon: "Car",
    items: [
      { name: "Tesla Model 3", id: "tesla-model-3", description: "The car that made EVs mainstream.", strengths: ["Full electric", "Supercharger network", "Autopilot", "Low running costs"] },
      { name: "Toyota Camry Hybrid", id: "toyota-camry-hybrid", description: "The most reliable car ever made.", strengths: ["Legendary reliability", "50+ MPG", "No range anxiety", "Low maintenance"] },
      { name: "BMW i4", id: "bmw-i4", description: "The luxury EV that actually drives like a BMW.", strengths: ["Premium interior", "BMW handling", "Fast charging", "Luxury EV"] },
      { name: "Honda Civic", id: "honda-civic", description: "The people's car.", strengths: ["Affordable", "Fuel efficient", "Fun to drive", "Bulletproof engine"] },
      { name: "Rivian R1S", id: "rivian-r1s", description: "The adventure EV.", strengths: ["Off-road capable", "7 seats", "Adventure ready", "Great design"] },
      { name: "Ford Mustang Mach-E", id: "mustang-mach-e", description: "Ford's answer to Tesla.", strengths: ["Good range", "Build quality", "Ford dealer network", "Mustang heritage"] },
    ],
  },
  {
    slug: "prediction-markets",
    name: "Prediction Markets",
    description: "Bet on the future. Too many platforms, too many fees. Here are the two the crowd trusts.",
    icon: "TrendingUp",
    items: [
      { name: "Polymarket", id: "polymarket", description: "The king of prediction markets.", strengths: ["Highest liquidity", "Real money", "Election accuracy", "Clean UX"] },
      { name: "Kalshi", id: "kalshi", description: "CFTC-regulated and legal in the US.", strengths: ["US regulated", "CFTC compliant", "Diverse markets", "Mobile app"] },
      { name: "Metaculus", id: "metaculus", description: "Community forecasting with calibrated predictions.", strengths: ["Calibration focused", "Academic credibility", "Free to play", "Long-term forecasts"] },
      { name: "Manifold Markets", id: "manifold", description: "Create a market on anything in seconds.", strengths: ["Create any market", "Play money", "Community driven", "Fast creation"] },
      { name: "Augur", id: "augur", description: "OG decentralized prediction market on Ethereum.", strengths: ["Decentralized", "Censorship resistant", "On-chain settlement", "No KYC"] },
      { name: "Drift BET", id: "drift-bet", description: "Solana-based prediction markets.", strengths: ["Solana speed", "Low fees", "DeFi native", "Fast settlement"] },
    ],
  },
  {
    slug: "social-media",
    name: "Social Media",
    description: "New platforms every month. Everyone's migrating somewhere. Here are the two that actually matter.",
    icon: "Users",
    items: [
      { name: "YouTube", id: "youtube", description: "The second largest search engine.", strengths: ["Video monopoly", "Creator economy", "Search engine", "All formats"] },
      { name: "X (Twitter)", id: "x-twitter", description: "Love it or hate it, this is where news breaks first.", strengths: ["Real-time news", "Cultural influence", "Massive reach", "API access"] },
      { name: "TikTok", id: "tiktok", description: "The algorithm that knows you better than you know yourself.", strengths: ["Best algorithm", "Culture engine", "Discovery", "Short-form king"] },
      { name: "Instagram", id: "instagram", description: "Where brands live and aesthetics matter.", strengths: ["Visual platform", "Brand standard", "Stories format", "Shopping built-in"] },
      { name: "Bluesky", id: "bluesky", description: "The decentralized Twitter alternative.", strengths: ["Decentralized", "Custom feeds", "Open protocol", "No ads (yet)"] },
      { name: "Threads", id: "threads", description: "Meta's X competitor.", strengths: ["Instagram integration", "Fast growth", "Meta resources", "ActivityPub soon"] },
    ],
  },
  {
    slug: "blockchains",
    name: "Best Blockchain",
    description: "Hundreds of L1s and L2s. Most are ghost chains. Here are the two that actually ship.",
    icon: "Blocks",
    items: [
      { name: "Ethereum", id: "ethereum", description: "The world computer.", strengths: ["Largest ecosystem", "DeFi backbone", "Most developers", "Battle tested"] },
      { name: "Solana", id: "solana", description: "Speed demon. 400ms finality.", strengths: ["Blazing fast", "Low fees", "Consumer apps", "Growing ecosystem"] },
      { name: "Bitcoin", id: "bitcoin", description: "Digital gold.", strengths: ["Most decentralized", "Store of value", "Institutional trust", "15-year track record"] },
      { name: "Base", id: "base", description: "Coinbase's L2.", strengths: ["Coinbase backing", "Low fees", "Easy onboarding", "OP Stack"] },
      { name: "Arbitrum", id: "arbitrum", description: "The OG Ethereum L2.", strengths: ["Highest L2 TVL", "Nitro tech", "DeFi hub", "EVM compatible"] },
      { name: "Avalanche", id: "avalanche", description: "Sub-second finality.", strengths: ["Sub-second finality", "Custom subnets", "Enterprise focus", "RWA leader"] },
      { name: "Sui", id: "sui", description: "Move-based chain from ex-Meta engineers.", strengths: ["Move language", "Object model", "Consumer focus", "Meta DNA"] },
    ],
  },
];

// Two votes per category — one for each of the top 2 items (different IPs)
const voteChoices = categories.map((cat) => {
  const sorted = [...cat.items].sort((a, b) => b.votes - a.votes);
  return {
    categorySlug: cat.slug,
    catName: cat.name,
    top1: { id: sorted[0].id, name: sorted[0].name },
    top2: { id: sorted[1].id, name: sorted[1].name },
  };
});

async function main() {
  console.log("=== Step 1: Clearing all votes ===\n");

  const { error: e1, count: c1 } = await supabase
    .from("votes")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000"); // delete all rows
  console.log(`  votes table: ${e1 ? "ERROR - " + e1.message : `cleared (${c1 ?? "all"} rows)`}`);

  const { error: e2, count: c2 } = await supabase
    .from("anonymous_votes")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");
  console.log(`  anonymous_votes table: ${e2 ? "ERROR - " + e2.message : `cleared (${c2 ?? "all"} rows)`}`);

  console.log("\n=== Step 2: Pinning all seed debates to Pinata ===\n");

  let pinata = null;
  if (pinataJwt && !pinataJwt.startsWith("your_")) {
    pinata = new PinataSDK({
      pinataJwt: pinataJwt,
      pinataGateway: pinataGateway || "",
    });
  }

  for (const cat of categories) {
    const metadata = {
      slug: cat.slug,
      name: cat.name,
      description: cat.description,
      icon: cat.icon,
      items: cat.items.map((i) => ({
        name: i.name,
        description: i.description,
        strengths: i.strengths,
      })),
      creator: "seed",
      createdAt: new Date().toISOString(),
      platform: "doubles",
      version: 1,
    };

    if (pinata) {
      try {
        const result = await pinata.upload.public
          .json(metadata)
          .name(`doubles-debate-${cat.slug}`)
          .keyvalues({ slug: cat.slug, platform: "doubles" });
        console.log(`  ${cat.name}: pinned -> CID ${result.cid}`);
      } catch (err) {
        console.log(`  ${cat.name}: FAILED - ${err.message}`);
      }
    } else {
      console.log(`  ${cat.name}: skipped (no Pinata JWT)`);
    }
  }

  console.log("\n=== Step 3: Casting anonymous votes (1 each for top 2 per category) ===\n");

  for (const choice of voteChoices) {
    // Vote for top 1 from IP A
    const { error: e1 } = await supabase.from("anonymous_votes").insert({
      ip_address: "seed-voter-a",
      category_slug: choice.categorySlug,
      item_id: choice.top1.id,
    });
    console.log(`  ${choice.catName}: ${choice.top1.name} ${e1 ? "FAILED - " + e1.message : "✓"}`);

    // Vote for top 2 from IP B
    const { error: e2 } = await supabase.from("anonymous_votes").insert({
      ip_address: "seed-voter-b",
      category_slug: choice.categorySlug,
      item_id: choice.top2.id,
    });
    console.log(`  ${choice.catName}: ${choice.top2.name} ${e2 ? "FAILED - " + e2.message : "✓"}`);
  }

  console.log("\nDone!");
}

main().catch(console.error);
