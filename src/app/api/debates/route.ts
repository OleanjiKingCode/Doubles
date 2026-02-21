import { auth } from "@/auth";
import { getServiceSupabase } from "@/lib/supabase";
import { getCategoryBySlug, seedAsUnified } from "@/lib/data";
import { searchDebates } from "@/lib/debates";
import { slugify, slugifyWithSuffix } from "@/lib/slug";
import { pinDebateToIPFS, type DebateMetadata } from "@/lib/pinata";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q");

  if (query) {
    const results = await searchDebates(query);
    return NextResponse.json({ debates: results });
  }

  return NextResponse.json({ debates: seedAsUnified() });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in to create a debate" }, { status: 401 });
  }

  const supabase = getServiceSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database not configured" },
      { status: 503 }
    );
  }

  const body = await req.json();
  const { name, description, icon, items } = body;

  // Validate
  if (!name || typeof name !== "string" || name.length < 3 || name.length > 100) {
    return NextResponse.json(
      { error: "Name must be 3-100 characters" },
      { status: 400 }
    );
  }

  if (!description || typeof description !== "string" || description.length < 10 || description.length > 500) {
    return NextResponse.json(
      { error: "Description must be 10-500 characters" },
      { status: 400 }
    );
  }

  if (!Array.isArray(items) || items.length < 2 || items.length > 20) {
    return NextResponse.json(
      { error: "Must have 2-20 items" },
      { status: 400 }
    );
  }

  for (const item of items) {
    if (!item.name || typeof item.name !== "string" || item.name.length < 1) {
      return NextResponse.json(
        { error: "Each item must have a name" },
        { status: 400 }
      );
    }
    if (!item.description || typeof item.description !== "string" || item.description.length < 1) {
      return NextResponse.json(
        { error: "Each item must have a description" },
        { status: 400 }
      );
    }
  }

  // Generate slug
  let slug = slugify(name);

  if (getCategoryBySlug(slug)) {
    slug = slugifyWithSuffix(name);
  }

  const { data: existing } = await supabase
    .from("debates")
    .select("slug")
    .eq("slug", slug)
    .maybeSingle();

  if (existing) {
    slug = slugifyWithSuffix(name);
  }

  // 1. Pin full debate content to IPFS (source of truth)
  const metadata: DebateMetadata = {
    slug,
    name: name.trim(),
    description: description.trim(),
    icon: icon || "MessageSquare",
    items: items.map((i: { name: string; description: string; strengths?: string[] }) => ({
      name: i.name.trim(),
      description: i.description.trim(),
      strengths: i.strengths ?? [],
    })),
    creator: session.user.id,
    createdAt: new Date().toISOString(),
    platform: "doubles",
    version: 1,
  };

  const cid = await pinDebateToIPFS(metadata);

  // 2. Store reference + slim copy in Supabase (for listing, search, votes)
  const { data: debate, error: debateError } = await supabase
    .from("debates")
    .insert({
      slug,
      name: name.trim(),
      description: description.trim(),
      icon: icon || "MessageSquare",
      creator_id: session.user.id,
      ipfs_cid: cid,
    })
    .select("*")
    .single();

  if (debateError) {
    if (debateError.code === "23505") {
      return NextResponse.json(
        { error: "A debate with this name already exists" },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: debateError.message }, { status: 500 });
  }

  // 3. Store item names in Supabase (for search + homepage cards)
  const itemRows = items.map(
    (item: { name: string; description: string; strengths?: string[] }, index: number) => ({
      debate_id: debate.id,
      item_slug: slugify(item.name) || `item-${index}`,
      name: item.name.trim(),
      description: item.description.trim(),
      strengths: item.strengths ?? [],
      sort_order: index,
    })
  );

  const { error: itemsError } = await supabase
    .from("debate_items")
    .insert(itemRows);

  if (itemsError) {
    await supabase.from("debates").delete().eq("id", debate.id);
    return NextResponse.json({ error: itemsError.message }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    debate: {
      slug,
      name: debate.name,
      description: debate.description,
      icon: debate.icon,
      ipfsCid: cid,
    },
  });
}
