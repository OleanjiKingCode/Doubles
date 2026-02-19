"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession, signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { ChevronUp, Check, LogIn, Loader2 } from "lucide-react";

const DAILY_VOTE_LIMIT = 50;
const LOCAL_STORAGE_KEY = "doubles-votes";

interface LocalVoteData {
  date: string;
  count: number;
  voted: Record<string, boolean>;
}

function getLocalVotes(): LocalVoteData {
  if (typeof window === "undefined")
    return { date: "", count: 0, voted: {} };
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      const data: LocalVoteData = JSON.parse(stored);
      if (data.date === new Date().toISOString().split("T")[0]) return data;
    }
  } catch {
    /* ignore */
  }
  return { date: new Date().toISOString().split("T")[0], count: 0, voted: {} };
}

function saveLocalVotes(data: LocalVoteData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
}

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return !!url && !url.startsWith("your_") && url.startsWith("http");
}

export function VoteButton({
  itemId,
  categorySlug,
}: {
  itemId: string;
  categorySlug: string;
}) {
  const { data: session } = useSession();
  const [hasVoted, setHasVoted] = useState(false);
  const [remaining, setRemaining] = useState(DAILY_VOTE_LIMIT);
  const [loading, setLoading] = useState(false);
  const [showCheck, setShowCheck] = useState(false);

  const voteKey = `${categorySlug}:${itemId}`;

  const refreshLocal = useCallback(() => {
    const data = getLocalVotes();
    setHasVoted(!!data.voted[voteKey]);
    setRemaining(DAILY_VOTE_LIMIT - data.count);
  }, [voteKey]);

  useEffect(() => {
    refreshLocal();
  }, [refreshLocal]);

  if (!session) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => signIn()}
        className="font-mono text-xs cursor-pointer gap-1"
      >
        <LogIn className="w-3 h-3" />
        Sign in
      </Button>
    );
  }

  const handleVote = async () => {
    if (hasVoted || remaining <= 0) return;

    if (isSupabaseConfigured()) {
      setLoading(true);
      try {
        const res = await fetch("/api/vote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ categorySlug, itemId }),
        });

        if (res.ok) {
          setHasVoted(true);
          setRemaining((r) => r - 1);
          setShowCheck(true);
          setTimeout(() => setShowCheck(false), 1500);
        } else {
          const data = await res.json();
          if (res.status === 409) setHasVoted(true);
          if (res.status === 429) setRemaining(0);
          console.error(data.error);
        }
      } finally {
        setLoading(false);
      }
    } else {
      const data = getLocalVotes();
      if (data.count >= DAILY_VOTE_LIMIT || data.voted[voteKey]) return;
      data.voted[voteKey] = true;
      data.count += 1;
      saveLocalVotes(data);
      setHasVoted(true);
      setRemaining(DAILY_VOTE_LIMIT - data.count);
      setShowCheck(true);
      setTimeout(() => setShowCheck(false), 1500);
    }
  };

  if (hasVoted) {
    return (
      <Button
        variant="outline"
        size="sm"
        disabled
        className="font-mono text-xs cursor-default"
      >
        {showCheck ? <Check className="w-3 h-3 mr-1" /> : null}
        Voted
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleVote}
      disabled={remaining <= 0 || loading}
      className="font-mono text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
    >
      {loading ? (
        <Loader2 className="w-3 h-3 mr-1 animate-spin" />
      ) : (
        <ChevronUp className="w-3 h-3 mr-1" />
      )}
      Vote
    </Button>
  );
}

export function VoteLimitIndicator() {
  const { data: session } = useSession();
  const [remaining, setRemaining] = useState(DAILY_VOTE_LIMIT);

  useEffect(() => {
    const data = getLocalVotes();
    setRemaining(DAILY_VOTE_LIMIT - data.count);
  }, []);

  if (!session) {
    return (
      <div className="font-mono text-[10px] text-muted-foreground">
        sign in to vote
      </div>
    );
  }

  return (
    <div className="font-mono text-[10px] text-muted-foreground flex items-center gap-2">
      <span className="w-1.5 h-1.5 bg-primary/20 rounded-full" />
      {remaining}/{DAILY_VOTE_LIMIT} votes left today
    </div>
  );
}
