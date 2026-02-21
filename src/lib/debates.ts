import { getServiceSupabase } from "@/lib/supabase";
import { fetchDebateFromIPFS } from "@/lib/pinata";
import {
  categories,
  getCategoryBySlug,
  seedAsUnified,
  type UnifiedCategory,
  type Item,
} from "@/lib/data";

interface DbDebate {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  creator_id: string;
  ipfs_cid: string | null;
  status: string;
  created_at: string;
  users: { name: string | null } | null;
}

interface DbDebateItem {
  item_slug: string;
  name: string;
  description: string;
  strengths: string[];
  sort_order: number;
  debate_id: string;
}

// Build UnifiedCategory from Supabase data (fallback when Pinata unavailable)
function dbToUnified(
  debate: DbDebate,
  items: DbDebateItem[]
): UnifiedCategory {
  return {
    slug: debate.slug,
    name: debate.name,
    description: debate.description,
    icon: debate.icon,
    source: "user",
    creatorId: debate.creator_id,
    creatorName: debate.users?.name ?? undefined,
    ipfsCid: debate.ipfs_cid ?? undefined,
    createdAt: debate.created_at,
    items: items
      .filter((i) => i.debate_id === debate.id)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map(
        (i): Item => ({
          id: i.item_slug,
          name: i.name,
          category: debate.slug,
          description: i.description,
          votes: 0,
          strengths: i.strengths ?? [],
        })
      ),
  };
}

// Build UnifiedCategory from Pinata IPFS content (primary source for detail pages)
function ipfsToUnified(
  debate: DbDebate,
  ipfsData: { items: Array<{ name: string; description: string; strengths: string[] }> }
): UnifiedCategory {
  return {
    slug: debate.slug,
    name: debate.name,
    description: debate.description,
    icon: debate.icon,
    source: "user",
    creatorId: debate.creator_id,
    creatorName: debate.users?.name ?? undefined,
    ipfsCid: debate.ipfs_cid ?? undefined,
    createdAt: debate.created_at,
    items: ipfsData.items.map(
      (item, index): Item => ({
        id: slugifyItemName(item.name, index),
        name: item.name,
        category: debate.slug,
        description: item.description,
        votes: 0,
        strengths: item.strengths ?? [],
      })
    ),
  };
}

function slugifyItemName(name: string, index: number): string {
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60);
  return slug || `item-${index}`;
}

// List user-created debates (slim data from Supabase — for homepage cards)
export async function getUserDebates(): Promise<UnifiedCategory[]> {
  const supabase = getServiceSupabase();
  if (!supabase) return [];

  const { data: debates } = await supabase
    .from("debates")
    .select("*, users(name)")
    .eq("status", "active")
    .order("created_at", { ascending: false });

  if (!debates || debates.length === 0) return [];

  const debateIds = debates.map((d: DbDebate) => d.id);
  const { data: items } = await supabase
    .from("debate_items")
    .select("*")
    .in("debate_id", debateIds);

  return debates.map((d: DbDebate) =>
    dbToUnified(d, (items as DbDebateItem[]) ?? [])
  );
}

// All debates merged (seed + user-created)
export async function getAllDebates(): Promise<UnifiedCategory[]> {
  const seed = seedAsUnified();
  const userDebates = await getUserDebates();
  return [...seed, ...userDebates];
}

// Get a single debate by slug — reads full content from Pinata when available
export async function getDebateBySlug(
  slug: string
): Promise<UnifiedCategory | null> {
  // Check seed data first (fast, no network)
  const seedCat = getCategoryBySlug(slug);
  if (seedCat) return { ...seedCat, source: "seed" };

  // Check Supabase for the debate reference
  const supabase = getServiceSupabase();
  if (!supabase) return null;

  const { data: debate } = await supabase
    .from("debates")
    .select("*, users(name)")
    .eq("slug", slug)
    .eq("status", "active")
    .maybeSingle();

  if (!debate) return null;

  // If we have an IPFS CID, fetch full content from Pinata (source of truth)
  if (debate.ipfs_cid) {
    const ipfsData = await fetchDebateFromIPFS(debate.ipfs_cid);
    if (ipfsData) {
      return ipfsToUnified(debate, ipfsData);
    }
    // Pinata fetch failed — fall back to Supabase copy
  }

  // Fallback: read from Supabase debate_items
  const { data: items } = await supabase
    .from("debate_items")
    .select("*")
    .eq("debate_id", debate.id);

  return dbToUnified(debate, (items as DbDebateItem[]) ?? []);
}

// Search debates — Supabase for listing/filtering, seed data client-side
export async function searchDebates(
  query: string
): Promise<UnifiedCategory[]> {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  // Filter seed data
  const seedResults = seedAsUnified().filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.items.some((i) => i.name.toLowerCase().includes(q))
  );

  // Search Supabase (name, description, + item names)
  const supabase = getServiceSupabase();
  if (!supabase) return seedResults;

  // Search debate names/descriptions
  const { data: debates } = await supabase
    .from("debates")
    .select("*, users(name)")
    .eq("status", "active")
    .or(`name.ilike.%${q}%,description.ilike.%${q}%`);

  // Also search item names to find debates by contender
  const { data: matchingItems } = await supabase
    .from("debate_items")
    .select("debate_id")
    .ilike("name", `%${q}%`);

  // Merge debate IDs from both sources
  const debateIds = new Set<string>();
  debates?.forEach((d: DbDebate) => debateIds.add(d.id));

  if (matchingItems && matchingItems.length > 0) {
    const itemDebateIds = matchingItems.map((i: { debate_id: string }) => i.debate_id);
    // Fetch any additional debates found via item search
    const { data: extraDebates } = await supabase
      .from("debates")
      .select("*, users(name)")
      .eq("status", "active")
      .in("id", itemDebateIds);

    extraDebates?.forEach((d: DbDebate) => debateIds.add(d.id));
    if (extraDebates) {
      debates?.push(
        ...extraDebates.filter((d: DbDebate) => !debates?.some((existing: DbDebate) => existing.id === d.id))
      );
    }
  }

  if (!debates || debates.length === 0) return seedResults;

  const allDebateIds = Array.from(debateIds);
  const { data: items } = await supabase
    .from("debate_items")
    .select("*")
    .in("debate_id", allDebateIds);

  const dbResults = debates.map((d: DbDebate) =>
    dbToUnified(d, (items as DbDebateItem[]) ?? [])
  );

  return [...seedResults, ...dbResults];
}
