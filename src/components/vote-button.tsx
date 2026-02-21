"use client";

import { useState, useEffect, useCallback, createContext, useContext, useRef } from "react";
import { useSession, signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { ChevronUp, Check, LogIn, Loader2, Lock } from "lucide-react";
import type { Item } from "@/lib/data";

const DAILY_VOTE_LIMIT = 50;
const ANON_VOTE_LIMIT = 5;
const LOCAL_STORAGE_KEY = "doubles-votes";
const ANON_LOCAL_KEY = "doubles-anon";

// --- Category vote context ---

interface CategoryVoteState {
  votedItemId: string | null;
  setVotedItemId: (id: string | null) => void;
  items: Item[];
  setItems: React.Dispatch<React.SetStateAction<Item[]>>;
  remaining: number;
  setRemaining: React.Dispatch<React.SetStateAction<number>>;
  isAuthenticated: boolean;
}

const CategoryVoteContext = createContext<CategoryVoteState>({
  votedItemId: null,
  setVotedItemId: () => {},
  items: [],
  setItems: () => {},
  remaining: ANON_VOTE_LIMIT,
  setRemaining: () => {},
  isAuthenticated: false,
});

export function useCategoryVote() {
  return useContext(CategoryVoteContext);
}

export function CategoryVoteProvider({
  categorySlug,
  initialItems,
  initialVotedItemId,
  initialRemaining,
  initialIsAuthenticated,
  children,
}: {
  categorySlug: string;
  initialItems: Item[];
  initialVotedItemId?: string | null;
  initialRemaining?: number;
  initialIsAuthenticated?: boolean;
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [votedItemId, setVotedItemId] = useState<string | null>(
    initialVotedItemId ?? null
  );
  const [remaining, setRemaining] = useState(
    initialRemaining ?? (initialIsAuthenticated ? DAILY_VOTE_LIMIT : ANON_VOTE_LIMIT)
  );
  const isAuthenticated = initialIsAuthenticated ?? false;

  useEffect(() => {
    // If server provided the vote status, cache it locally
    if (initialVotedItemId) {
      const local = isAuthenticated ? getLocalVotes() : getAnonLocalVotes();
      const key = `${categorySlug}:${initialVotedItemId}`;
      if (!local.voted[key]) {
        local.voted[key] = true;
        if (isAuthenticated) saveLocalVotes(local as LocalVoteData);
        else saveAnonLocalVotes(local as AnonVoteData);
      }
    }
  }, [categorySlug, initialVotedItemId, isAuthenticated]);

  return (
    <CategoryVoteContext.Provider value={{
      votedItemId, setVotedItemId,
      items, setItems,
      remaining, setRemaining,
      isAuthenticated,
    }}>
      {children}
    </CategoryVoteContext.Provider>
  );
}

// --- Local storage helpers ---

interface LocalVoteData {
  date: string;
  count: number;
  voted: Record<string, boolean>;
}

interface AnonVoteData {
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

function getAnonLocalVotes(): AnonVoteData {
  if (typeof window === "undefined") return { count: 0, voted: {} };
  try {
    const stored = localStorage.getItem(ANON_LOCAL_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    /* ignore */
  }
  return { count: 0, voted: {} };
}

function saveAnonLocalVotes(data: AnonVoteData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ANON_LOCAL_KEY, JSON.stringify(data));
}

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return !!url && !url.startsWith("your_") && url.startsWith("http");
}

// --- Vote button ---

export function VoteButton({
  itemId,
  categorySlug,
}: {
  itemId: string;
  categorySlug: string;
}) {
  const {
    votedItemId, setVotedItemId,
    items, setItems,
    remaining, setRemaining,
    isAuthenticated,
  } = useContext(CategoryVoteContext);
  const [loading, setLoading] = useState(false);
  const [showCheck, setShowCheck] = useState(false);

  const voteKey = `${categorySlug}:${itemId}`;
  const isThisVoted = votedItemId === itemId;
  const isOtherVoted = votedItemId !== null && votedItemId !== itemId;

  // Refs for rollback snapshots
  const votedRef = useRef(votedItemId);
  const itemsRef = useRef(items);
  votedRef.current = votedItemId;
  itemsRef.current = items;

  const applyOptimistic = () => {
    setVotedItemId(itemId);
    setItems((prev) =>
      prev
        .map((i) => (i.id === itemId ? { ...i, votes: i.votes + 1 } : i))
        .sort((a, b) => b.votes - a.votes)
    );
    setRemaining((r) => r - 1);
    setShowCheck(true);
    setTimeout(() => setShowCheck(false), 1500);
  };

  const rollback = (prevVotedId: string | null, prevItems: Item[], prevRemaining: number) => {
    setVotedItemId(prevVotedId);
    setItems(() => prevItems);
    setRemaining(prevRemaining);
    setShowCheck(false);
  };

  const handleVote = async () => {
    if (isThisVoted || isOtherVoted || remaining <= 0) return;

    // Snapshot for rollback
    const prevVotedId = votedRef.current;
    const prevItems = [...itemsRef.current];
    const prevRemaining = remaining;

    if (isSupabaseConfigured()) {
      // Optimistic update
      applyOptimistic();

      try {
        const res = await fetch("/api/vote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ categorySlug, itemId }),
        });

        if (res.ok) {
          const data = await res.json();
          // Persist to localStorage
          if (isAuthenticated) {
            const local = getLocalVotes();
            local.voted[voteKey] = true;
            local.count += 1;
            saveLocalVotes(local);
          } else {
            if (data.anonRemaining !== undefined) setRemaining(data.anonRemaining);
            const local = getAnonLocalVotes();
            local.voted[voteKey] = true;
            local.count += 1;
            saveAnonLocalVotes(local);
          }
        } else {
          const data = await res.json();
          if (res.status === 409) {
            // Already voted — set to server's answer, undo count bump
            const serverId = data.votedFor ?? itemId;
            setVotedItemId(serverId);
            setItems(() => prevItems);
            setRemaining(prevRemaining);
            // Cache server's answer
            if (isAuthenticated) {
              const local = getLocalVotes();
              local.voted[`${categorySlug}:${serverId}`] = true;
              saveLocalVotes(local);
            } else {
              const local = getAnonLocalVotes();
              local.voted[`${categorySlug}:${serverId}`] = true;
              saveAnonLocalVotes(local);
            }
          } else {
            // Real failure — full rollback
            rollback(prevVotedId, prevItems, prevRemaining);
          }
          if (res.status === 429) {
            setRemaining(0);
            if (!isAuthenticated) signIn();
          }
          console.error(data.error);
        }
      } catch {
        rollback(prevVotedId, prevItems, prevRemaining);
      }
    } else {
      // No Supabase — localStorage only
      if (isAuthenticated) {
        const data = getLocalVotes();
        const catVoted = Object.keys(data.voted).some(
          (k) => k.startsWith(`${categorySlug}:`) && data.voted[k]
        );
        if (data.count >= DAILY_VOTE_LIMIT || catVoted) return;
        data.voted[voteKey] = true;
        data.count += 1;
        saveLocalVotes(data);
      } else {
        const data = getAnonLocalVotes();
        const catVoted = Object.keys(data.voted).some(
          (k) => k.startsWith(`${categorySlug}:`) && data.voted[k]
        );
        if (data.count >= ANON_VOTE_LIMIT || catVoted) return;
        data.voted[voteKey] = true;
        data.count += 1;
        saveAnonLocalVotes(data);
      }
      applyOptimistic();
    }
  };

  if (isThisVoted) {
    return (
      <Button variant="outline" size="sm" disabled className="font-mono text-xs cursor-default">
        {showCheck ? <Check className="w-3 h-3 mr-1" /> : null}
        Voted
      </Button>
    );
  }

  if (isOtherVoted) {
    return (
      <Button variant="outline" size="sm" disabled className="font-mono text-xs cursor-default opacity-40">
        <Lock className="w-3 h-3 mr-1" />
        Locked
      </Button>
    );
  }

  if (!isAuthenticated && remaining <= 0) {
    return (
      <Button variant="outline" size="sm" onClick={() => signIn()} className="font-mono text-xs cursor-pointer gap-1">
        <LogIn className="w-3 h-3" />
        Sign in
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleVote}
      disabled={remaining <= 0 || loading}
      className="font-mono text-xs cursor-pointer"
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
  const { remaining, isAuthenticated } = useContext(CategoryVoteContext);

  if (isAuthenticated) {
    return (
      <div className="font-mono text-[10px] text-muted-foreground flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-primary/20 rounded-full" />
        {remaining}/{DAILY_VOTE_LIMIT} votes left today
      </div>
    );
  }

  if (remaining <= 0) {
    return (
      <div className="font-mono text-[10px] text-muted-foreground">
        <button onClick={() => signIn()} className="underline cursor-pointer">
          Sign in
        </button>{" "}
        to keep voting
      </div>
    );
  }

  return (
    <div className="font-mono text-[10px] text-muted-foreground">
      {remaining}/{ANON_VOTE_LIMIT} free votes —{" "}
      <button onClick={() => signIn()} className="underline cursor-pointer">
        sign in
      </button>{" "}
      for 50/day
    </div>
  );
}
