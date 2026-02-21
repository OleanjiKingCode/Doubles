import { auth } from "@/auth";
import { getServiceSupabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

const DAILY_VOTE_LIMIT = 50;
const ANON_VOTE_LIMIT = 5;

function getClientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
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

    const { error } = await supabase.from("votes").insert({
      user_id: userId,
      category_slug: categorySlug,
      item_id: itemId,
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "Already voted for this item" },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  }

  // --- Anonymous user (IP-based) ---
  const ip = getClientIp(req);

  // Check if already voted for this specific item
  const { data: existingVote } = await supabase
    .from("anonymous_votes")
    .select("id")
    .eq("ip_address", ip)
    .eq("category_slug", categorySlug)
    .eq("item_id", itemId)
    .maybeSingle();

  if (existingVote) {
    return NextResponse.json(
      { error: "Already voted for this item" },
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
        { error: "Already voted for this item" },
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

  // Anon status check: ?anon=true&category=slug&item=itemId
  if (searchParams.get("anon") === "true") {
    const ip = getClientIp(req);
    const categorySlug = searchParams.get("category");
    const itemId = searchParams.get("item");

    const { count } = await supabase
      .from("anonymous_votes")
      .select("*", { count: "exact", head: true })
      .eq("ip_address", ip);

    const remaining = Math.max(0, ANON_VOTE_LIMIT - (count ?? 0));

    if (categorySlug && itemId) {
      const { data: existingVote } = await supabase
        .from("anonymous_votes")
        .select("id")
        .eq("ip_address", ip)
        .eq("category_slug", categorySlug)
        .eq("item_id", itemId)
        .maybeSingle();

      return NextResponse.json({ voted: !!existingVote, remaining });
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
