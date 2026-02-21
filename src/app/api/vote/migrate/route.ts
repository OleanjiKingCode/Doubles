import { auth } from "@/auth";
import { getServiceSupabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

function getClientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "127.0.0.1"
  );
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const supabase = getServiceSupabase();
  if (!supabase) {
    return NextResponse.json({ migrated: 0 });
  }

  const ip = getClientIp(req);
  if (ip === "unknown") {
    return NextResponse.json({ migrated: 0 });
  }

  const userId = session.user.id;

  // Find all anonymous votes from this IP
  const { data: anonVotes } = await supabase
    .from("anonymous_votes")
    .select("*")
    .eq("ip_address", ip);

  if (!anonVotes || anonVotes.length === 0) {
    return NextResponse.json({ migrated: 0 });
  }

  let migrated = 0;

  for (const vote of anonVotes) {
    // Check if user already voted in this category (authenticated)
    const { data: existing } = await supabase
      .from("votes")
      .select("id")
      .eq("user_id", userId)
      .eq("category_slug", vote.category_slug)
      .maybeSingle();

    if (existing) {
      // User already has an authenticated vote in this category — skip but still delete the anon vote
      await supabase
        .from("anonymous_votes")
        .delete()
        .eq("id", vote.id);
      continue;
    }

    // Insert into authenticated votes table
    const { error } = await supabase.from("votes").insert({
      user_id: userId,
      category_slug: vote.category_slug,
      item_id: vote.item_id,
    });

    if (!error) {
      // Remove the anonymous vote
      await supabase
        .from("anonymous_votes")
        .delete()
        .eq("id", vote.id);
      migrated++;
    }
  }

  return NextResponse.json({ migrated });
}
