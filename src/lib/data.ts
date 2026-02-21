export interface Item {
  id: string;
  name: string;
  category: string;
  description: string;
  votes: number;
  strengths: string[];
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
  items: Item[];
}

export interface UnifiedCategory extends Category {
  source: "seed" | "user";
  creatorId?: string;
  creatorName?: string;
  ipfsCid?: string;
  createdAt?: string;
}

export function seedAsUnified(): UnifiedCategory[] {
  return categories.map((c) => ({ ...c, source: "seed" as const }));
}

export const categories: Category[] = [
  {
    slug: "ai-models",
    name: "AI Models",
    description:
      "Too many models, too many wrappers. Here are the two that matter right now.",
    icon: "Brain",
    items: [
      { id: "gpt-4o", name: "GPT-4o", category: "ai-models", description: "Handles everything — code, vision, voice. The swiss army knife that just works when you need reliability.", votes: 4821, strengths: ["Best all-rounder", "Multimodal native", "Huge ecosystem", "Fast responses"] },
      { id: "claude-sonnet", name: "Claude 3.5 Sonnet", category: "ai-models", description: "Writes code like a senior engineer and follows instructions like it actually reads them. The thinking model people trust.", votes: 4567, strengths: ["Superior coding", "Follows nuance", "200K context", "Honest responses"] },
      { id: "gemini-pro", name: "Gemini 2.0 Flash", category: "ai-models", description: "Google's fastest model. Great for quick tasks, surprisingly capable, and deeply integrated with Google's ecosystem.", votes: 2890, strengths: ["Blazing fast", "Free tier", "Google integration", "Long context"] },
      { id: "llama-3", name: "Llama 3.3 70B", category: "ai-models", description: "Open source champion. Run it locally, fine-tune it, own it. No API keys, no limits, no middlemen.", votes: 2456, strengths: ["Open source", "Run locally", "Fine-tunable", "No vendor lock-in"] },
      { id: "deepseek-v3", name: "DeepSeek V3", category: "ai-models", description: "The dark horse that shocked everyone. Incredible performance-per-dollar, especially for coding and math.", votes: 2134, strengths: ["Incredible value", "Math & coding", "Open weights", "MoE architecture"] },
      { id: "mistral-large", name: "Mistral Large", category: "ai-models", description: "European AI at its finest. Multilingual powerhouse with strong reasoning and competitive pricing.", votes: 1823, strengths: ["Multilingual", "Strong reasoning", "EU-based", "Competitive pricing"] },
      { id: "grok-2", name: "Grok 2", category: "ai-models", description: "xAI's real-time model with live internet access. Unfiltered, fast, and always current.", votes: 1245, strengths: ["Real-time data", "Unfiltered", "Fast inference", "X integration"] },
    ],
  },
  {
    slug: "big-three",
    name: "Big Three",
    description:
      "Which trio IS the Big Three? Everyone has a different answer. Vote for the combination you ride for.",
    icon: "Swords",
    items: [
      { id: "op-naruto-bleach", name: "One Piece, Naruto, Bleach", category: "big-three", description: "The original Big Three. The trio that ran Shonen Jump in the 2000s and defined a generation. This is the answer most people give, and most people are right.", votes: 8234, strengths: ["The OG trio", "Shonen Jump era", "Global cultural impact", "Defined a generation"] },
      { id: "dbz-op-naruto", name: "Dragon Ball Z, One Piece, Naruto", category: "big-three", description: "Swap Bleach for Goku. DBZ came first, opened the door for everything, and Goku is bigger than any Big Three. Some say this is the real trio.", votes: 6890, strengths: ["Goku is Goku", "DBZ opened the door", "Bigger global reach", "OG anime gateway"] },
      { id: "op-naruto-aot", name: "One Piece, Naruto, Attack on Titan", category: "big-three", description: "Bleach fell off, AOT took its spot. The modern rewrite of the Big Three with the anime that brought the whole world back to the genre.", votes: 5432, strengths: ["AOT revived anime", "Modern classic", "Mainstream crossover", "Complete story"] },
      { id: "dbz-op-bleach", name: "Dragon Ball Z, One Piece, Bleach", category: "big-three", description: "Naruto had too much filler. DBZ earned its place. One Piece is undeniable. Bleach has the drip. This is the real lineup.", votes: 3456, strengths: ["No filler argument", "DBZ legacy", "Bleach's comeback", "Power trio"] },
      { id: "jjk-ds-csm", name: "Jujutsu Kaisen, Demon Slayer, Chainsaw Man", category: "big-three", description: "The new gen Big Three. If we're talking RIGHT NOW, these three run the game. The old heads won't admit it but it's true.", votes: 4123, strengths: ["New gen dominance", "Peak animation", "Current relevance", "Fresh energy"] },
      { id: "dbz-naruto-bleach", name: "Dragon Ball Z, Naruto, Bleach", category: "big-three", description: "One Piece is too long. Replace it with the anime that literally started everything. Dragon Ball walked so everyone else could run.", votes: 2890, strengths: ["DBZ is the foundation", "Naruto emotion", "Bleach style", "Classic lineup"] },
    ],
  },
  {
    slug: "football-goat",
    name: "Football GOAT",
    description:
      "The argument that never ends. Ronaldo or Messi? Here's what the people actually think.",
    icon: "Trophy",
    items: [
      { id: "messi", name: "Lionel Messi", category: "football-goat", description: "8 Ballon d'Ors. World Cup winner. The little magician from Rosario who made football look like art. The GOAT debate ends here for most.", votes: 7234, strengths: ["8 Ballon d'Ors", "World Cup winner", "All-time top scorer", "Beautiful football"] },
      { id: "ronaldo", name: "Cristiano Ronaldo", category: "football-goat", description: "5 Ballon d'Ors. 900+ career goals. The machine who was built, not born. Dominated every league he touched.", votes: 6890, strengths: ["900+ goals", "5 leagues dominated", "Physical peak", "Clutch performer"] },
      { id: "r9", name: "Ronaldo Nazario (R9)", category: "football-goat", description: "The original Ronaldo. Before injuries took his knees, he was the most complete striker football has ever seen. Il Fenomeno.", votes: 4567, strengths: ["Most talented ever", "Il Fenomeno", "2002 World Cup", "Pre-injury peak"] },
      { id: "maradona", name: "Diego Maradona", category: "football-goat", description: "The Hand of God and the Goal of the Century in the same match. Single-handedly dragged Argentina to a World Cup. Napoli's god.", votes: 3890, strengths: ["Hand of God", "Single-handed WC", "Napoli legend", "Pure genius"] },
      { id: "pele", name: "Pelé", category: "football-goat", description: "Three World Cups. 1000+ goals. The king of football before there was a debate. Some say the numbers are inflated. The legacy isn't.", votes: 3456, strengths: ["3 World Cups", "1000+ goals", "The original king", "Global ambassador"] },
      { id: "zidane", name: "Zinedine Zidane", category: "football-goat", description: "The most elegant footballer to ever live. That Champions League volley. That World Cup final headbutt. Pure theatre.", votes: 2890, strengths: ["Most elegant", "CL volley", "Big game player", "France legend"] },
    ],
  },
  {
    slug: "tv-shows",
    name: "TV Shows",
    description:
      "Everyone's got an opinion. Too many 'greatest of all time' lists. Here are the two that actually hold up.",
    icon: "Tv",
    items: [
      { id: "game-of-thrones", name: "Game of Thrones", category: "tv-shows", description: "The show that made the entire planet stop on Sunday nights. Dragons, politics, betrayal. Yes, the ending was rough. The journey was unmatched.", votes: 6234, strengths: ["Cultural phenomenon", "World building", "Ensemble cast", "Peak television"] },
      { id: "breaking-bad", name: "Breaking Bad", category: "tv-shows", description: "A chemistry teacher becomes a drug lord and somehow you root for him. Perfect pacing, perfect ending, perfect show.", votes: 5987, strengths: ["Perfect ending", "Character arc", "Zero filler", "Cranston's performance"] },
      { id: "the-wire", name: "The Wire", category: "tv-shows", description: "The show critics call the best ever made. Baltimore's institutions laid bare. Slow burn that rewards patience.", votes: 3456, strengths: ["Most realistic", "Social commentary", "Deep characters", "Critics' GOAT"] },
      { id: "sopranos", name: "The Sopranos", category: "tv-shows", description: "The show that started the golden age of TV. Tony Soprano in therapy changed everything we expect from television.", votes: 3234, strengths: ["Started golden age", "Gandolfini", "Psychology depth", "Cultural impact"] },
      { id: "better-call-saul", name: "Better Call Saul", category: "tv-shows", description: "The prequel that might be better than Breaking Bad. Slow, methodical, and Bob Odenkirk deserved every award.", votes: 2890, strengths: ["Slow burn master", "Odenkirk", "Character study", "Worthy prequel"] },
      { id: "stranger-things", name: "Stranger Things", category: "tv-shows", description: "80s nostalgia meets supernatural horror. Made Netflix a household name and launched a thousand Eggo memes.", votes: 2345, strengths: ["Nostalgia", "Great cast", "Soundtrack", "Netflix flagship"] },
    ],
  },
  {
    slug: "cars",
    name: "Cars",
    description:
      "Gas, electric, hybrid — too many versions of everything. Here are the two people actually want.",
    icon: "Car",
    items: [
      { id: "tesla-model-3", name: "Tesla Model 3", category: "cars", description: "The car that made EVs mainstream. Autopilot, supercharger network, and that acceleration that pins you to the seat.", votes: 5678, strengths: ["Full electric", "Supercharger network", "Autopilot", "Low running costs"] },
      { id: "toyota-camry-hybrid", name: "Toyota Camry Hybrid", category: "cars", description: "The most reliable car ever made, now with a hybrid engine. 50+ MPG, zero drama, runs forever.", votes: 4890, strengths: ["Legendary reliability", "50+ MPG", "No range anxiety", "Low maintenance"] },
      { id: "bmw-i4", name: "BMW i4", category: "cars", description: "The luxury EV that actually drives like a BMW. Fast, refined, and makes Tesla interiors look like a tablet on wheels.", votes: 3456, strengths: ["Premium interior", "BMW handling", "Fast charging", "Luxury EV"] },
      { id: "honda-civic", name: "Honda Civic", category: "cars", description: "The people's car. Affordable, fuel-efficient, fun to drive, and it just works for another 200K miles.", votes: 3234, strengths: ["Affordable", "Fuel efficient", "Fun to drive", "Bulletproof engine"] },
      { id: "rivian-r1s", name: "Rivian R1S", category: "cars", description: "The adventure EV. Off-road capable, seats 7, and looks like it was designed by someone who actually goes outside.", votes: 2345, strengths: ["Off-road capable", "7 seats", "Adventure ready", "Great design"] },
      { id: "mustang-mach-e", name: "Ford Mustang Mach-E", category: "cars", description: "Ford's answer to Tesla. Surprisingly good range, actual build quality, and the Mustang badge still turns heads.", votes: 1987, strengths: ["Good range", "Build quality", "Ford dealer network", "Mustang heritage"] },
    ],
  },
  {
    slug: "prediction-markets",
    name: "Prediction Markets",
    description:
      "Bet on the future. Too many platforms, too many fees. Here are the two the crowd trusts.",
    icon: "TrendingUp",
    items: [
      { id: "polymarket", name: "Polymarket", category: "prediction-markets", description: "The king of prediction markets. Massive liquidity, real-money bets, and the platform that called elections better than pundits.", votes: 5890, strengths: ["Highest liquidity", "Real money", "Election accuracy", "Clean UX"] },
      { id: "kalshi", name: "Kalshi", category: "prediction-markets", description: "CFTC-regulated and legal in the US. The prediction market for people who want compliance with their speculation.", votes: 4123, strengths: ["US regulated", "CFTC compliant", "Diverse markets", "Mobile app"] },
      { id: "metaculus", name: "Metaculus", category: "prediction-markets", description: "Community forecasting with calibrated predictions. No money, just reputation and the quest for accurate foresight.", votes: 2567, strengths: ["Calibration focused", "Academic credibility", "Free to play", "Long-term forecasts"] },
      { id: "manifold", name: "Manifold Markets", category: "prediction-markets", description: "Create a market on anything in seconds. Play money keeps it accessible, community keeps it fun.", votes: 2345, strengths: ["Create any market", "Play money", "Community driven", "Fast creation"] },
      { id: "augur", name: "Augur", category: "prediction-markets", description: "OG decentralized prediction market on Ethereum. Censorship-resistant betting for the crypto-native.", votes: 1234, strengths: ["Decentralized", "Censorship resistant", "On-chain settlement", "No KYC"] },
      { id: "drift-bet", name: "Drift BET", category: "prediction-markets", description: "Solana-based prediction markets with fast settlement and low fees. DeFi meets forecasting.", votes: 987, strengths: ["Solana speed", "Low fees", "DeFi native", "Fast settlement"] },
    ],
  },
  {
    slug: "social-media",
    name: "Social Media",
    description:
      "New platforms every month. Everyone's migrating somewhere. Here are the two that actually matter.",
    icon: "Users",
    items: [
      { id: "youtube", name: "YouTube", category: "social-media", description: "The second largest search engine. Long-form, short-form, live — if content exists, it lives here. Irreplaceable.", votes: 6123, strengths: ["Video monopoly", "Creator economy", "Search engine", "All formats"] },
      { id: "x-twitter", name: "X (Twitter)", category: "social-media", description: "Love it or hate it, this is where news breaks first. Real-time conversation, culture wars, and the town square of the internet.", votes: 5432, strengths: ["Real-time news", "Cultural influence", "Massive reach", "API access"] },
      { id: "tiktok", name: "TikTok", category: "social-media", description: "The algorithm that knows you better than you know yourself. Attention capture perfected. Culture factory.", votes: 4567, strengths: ["Best algorithm", "Culture engine", "Discovery", "Short-form king"] },
      { id: "instagram", name: "Instagram", category: "social-media", description: "Where brands live and aesthetics matter. Stories, Reels, shopping — Meta's cash cow that refuses to die.", votes: 3456, strengths: ["Visual platform", "Brand standard", "Stories format", "Shopping built-in"] },
      { id: "bluesky", name: "Bluesky", category: "social-media", description: "The decentralized Twitter alternative built on AT Protocol. Where the tech crowd migrated when X got weird.", votes: 2345, strengths: ["Decentralized", "Custom feeds", "Open protocol", "No ads (yet)"] },
      { id: "threads", name: "Threads", category: "social-media", description: "Meta's X competitor that launched to 100M users in a week. Leveraging Instagram's social graph for text-based conversations.", votes: 1890, strengths: ["Instagram integration", "Fast growth", "Meta resources", "ActivityPub soon"] },
    ],
  },
  {
    slug: "blockchains",
    name: "Best Blockchain",
    description:
      "Hundreds of L1s and L2s. Most are ghost chains. Here are the two that actually ship.",
    icon: "Blocks",
    items: [
      { id: "ethereum", name: "Ethereum", category: "blockchains", description: "The world computer. Every DeFi protocol, every NFT, every L2 — they all come home to Ethereum. The network effect is unbreakable.", votes: 6789, strengths: ["Largest ecosystem", "DeFi backbone", "Most developers", "Battle tested"] },
      { id: "solana", name: "Solana", category: "blockchains", description: "Speed demon. 400ms finality, near-zero fees, and the chain that actually scales for real consumer apps.", votes: 5678, strengths: ["Blazing fast", "Low fees", "Consumer apps", "Growing ecosystem"] },
      { id: "bitcoin", name: "Bitcoin", category: "blockchains", description: "Digital gold. 15 years of survival, institutional adoption, and the network effect that won't quit. Not a platform — a protocol.", votes: 4567, strengths: ["Most decentralized", "Store of value", "Institutional trust", "15-year track record"] },
      { id: "base", name: "Base", category: "blockchains", description: "Coinbase's L2 that nobody expected to win. Low fees, massive onboarding, and the corporate-backed chain that developers actually use.", votes: 3456, strengths: ["Coinbase backing", "Low fees", "Easy onboarding", "OP Stack"] },
      { id: "arbitrum", name: "Arbitrum", category: "blockchains", description: "The OG Ethereum L2 with the most TVL. Where serious DeFi protocols deploy first. Quiet execution.", votes: 2890, strengths: ["Highest L2 TVL", "Nitro tech", "DeFi hub", "EVM compatible"] },
      { id: "avalanche", name: "Avalanche", category: "blockchains", description: "Sub-second finality with customizable subnets. The chain for institutions and real-world assets.", votes: 1890, strengths: ["Sub-second finality", "Custom subnets", "Enterprise focus", "RWA leader"] },
      { id: "sui", name: "Sui", category: "blockchains", description: "Move-based chain from ex-Meta engineers. Object-centric model that makes building consumer apps actually intuitive.", votes: 1567, strengths: ["Move language", "Object model", "Consumer focus", "Meta DNA"] },
    ],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getTopTwo(category: Category): [Item, Item] {
  const sorted = [...category.items].sort((a, b) => b.votes - a.votes);
  return [sorted[0], sorted[1]];
}

export function getRunnersUp(category: Category): Item[] {
  const sorted = [...category.items].sort((a, b) => b.votes - a.votes);
  return sorted.slice(2);
}

export function getTotalVotes(): number {
  return categories.reduce(
    (total, cat) =>
      total + cat.items.reduce((catTotal, item) => catTotal + item.votes, 0),
    0
  );
}
