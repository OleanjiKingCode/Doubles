import { auth } from "@/auth";
import { getServiceSupabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

const DAILY_VOTE_LIMIT = 50;

export async function POST(req: Request) {
  const supabase = getServiceSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database not configured. Votes are stored locally." },
      { status: 503 }
    );
  }

  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { categorySlug, itemId } = await req.json();
  if (!categorySlug || !itemId) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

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

export async function GET(req: Request) {
  const supabase = getServiceSupabase();
  if (!supabase) {
    return NextResponse.json({ votes: [], fallback: true });
  }

  const { searchParams } = new URL(req.url);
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
