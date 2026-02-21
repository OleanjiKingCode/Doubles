import { auth } from "@/auth";
import { getServiceSupabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

const DAILY_VOTE_LIMIT = 50;
const ANON_VOTE_LIMIT = 5;

function getClientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "127.0.0.1"
  );
}

export async function POST(req: Request) {
  const supabase = getServiceSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database not configured. Votes are stored locally." },
      { status: 503 }
    );
  }

  const { categorySlug, itemId } = await req.json();
  if (!categorySlug || !itemId) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const session = await auth();

  // --- Authenticated user ---
  if (session?.user?.id) {
    const userId = session.user.id;

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const { count } = await supabase
      .from("votes")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId)
      .gte("created_at", todayStart.toISOString());

    if ((count ?? 0) >= DAILY_VOTE_LIMIT) {
      return NextResponse.json(
        { error: "Daily vote limit reached", limit: DAILY_VOTE_LIMIT },
        { status: 429 }
      );
    }

    // One vote per category — check if already voted for ANY item in this category
    const { data: existingCategoryVote } = await supabase
      .from("votes")
      .select("item_id")
      .eq("user_id", userId)
      .eq("category_slug", categorySlug)
      .maybeSingle();

    if (existingCategoryVote) {
      return NextResponse.json(
        {
          error: "Already voted in this debate",
          votedFor: existingCategoryVote.item_id,
        },
        { status: 409 }
      );
    }

    const { error } = await supabase.from("votes").insert({
      user_id: userId,
      category_slug: categorySlug,
      item_id: itemId,
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "Already voted in this debate" },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  }

  // --- Anonymous user (IP-based) ---
  const ip = getClientIp(req);

  // One vote per category — check if already voted for ANY item in this category
  const { data: existingCategoryVote } = await supabase
    .from("anonymous_votes")
    .select("item_id")
    .eq("ip_address", ip)
    .eq("category_slug", categorySlug)
    .maybeSingle();

  if (existingCategoryVote) {
    return NextResponse.json(
      {
        error: "Already voted in this debate",
        votedFor: existingCategoryVote.item_id,
      },
      { status: 409 }
    );
  }

  // Check total anon vote count for this IP
  const { count: anonCount } = await supabase
    .from("anonymous_votes")
    .select("*", { count: "exact", head: true })
    .eq("ip_address", ip);

  if ((anonCount ?? 0) >= ANON_VOTE_LIMIT) {
    return NextResponse.json(
      {
        error: "Free vote limit reached. Sign in to continue.",
        requiresAuth: true,
        limit: ANON_VOTE_LIMIT,
      },
      { status: 429 }
    );
  }

  const { error } = await supabase.from("anonymous_votes").insert({
    ip_address: ip,
    category_slug: categorySlug,
    item_id: itemId,
  });

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json(
        { error: "Already voted in this debate" },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { count: newCount } = await supabase
    .from("anonymous_votes")
    .select("*", { count: "exact", head: true })
    .eq("ip_address", ip);

  return NextResponse.json({
    success: true,
    anonRemaining: Math.max(0, ANON_VOTE_LIMIT - (newCount ?? 0)),
  });
}

export async function GET(req: Request) {
  const supabase = getServiceSupabase();
  const { searchParams } = new URL(req.url);

  if (!supabase) {
    return NextResponse.json({ votes: [], fallback: true });
  }

  // Anon status check: ?anon=true&category=slug
  if (searchParams.get("anon") === "true") {
    const ip = getClientIp(req);
    const categorySlug = searchParams.get("category");

    const { count } = await supabase
      .from("anonymous_votes")
      .select("*", { count: "exact", head: true })
      .eq("ip_address", ip);

    const remaining = Math.max(0, ANON_VOTE_LIMIT - (count ?? 0));

    // Check which item (if any) was voted for in this category
    if (categorySlug) {
      const { data: existingVote } = await supabase
        .from("anonymous_votes")
        .select("item_id")
        .eq("ip_address", ip)
        .eq("category_slug", categorySlug)
        .maybeSingle();

      return NextResponse.json({
        votedFor: existingVote?.item_id ?? null,
        remaining,
      });
    }

    return NextResponse.json({ remaining });
  }

  // Regular vote counts
  const categorySlug = searchParams.get("category");

  if (categorySlug) {
    const { data } = await supabase
      .from("vote_counts")
      .select("*")
      .eq("category_slug", categorySlug)
      .order("vote_count", { ascending: false });

    return NextResponse.json({ votes: data ?? [] });
  }

  const { data } = await supabase
    .from("vote_counts")
    .select("*")
    .order("vote_count", { ascending: false });

  return NextResponse.json({ votes: data ?? [] });
}
