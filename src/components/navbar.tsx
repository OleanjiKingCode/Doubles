"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { LogIn, LogOut, User, Plus, Search } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Logo size="sm" />

        <div className="flex items-center gap-3">
          <Link
            href="/search"
            className="text-muted-foreground hover:text-foreground transition-colors"
            title="Search"
          >
            <Search className="w-4 h-4" />
          </Link>

          <ThemeToggle />

          {session ? (
            <div className="flex items-center gap-3">
              <Link
                href="/create"
                className="flex items-center gap-1.5 text-xs font-mono border border-border px-2.5 py-1 hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Plus className="w-3 h-3" />
                <span className="hidden sm:inline">Create</span>
              </Link>
              <div className="flex items-center gap-2">
                {session.user?.image ? (
                  <img
                    src={session.user.image}
                    alt=""
                    className="w-6 h-6 rounded-full"
                  />
                ) : (
                  <User className="w-4 h-4" />
                )}
                <span className="text-xs font-mono text-muted-foreground hidden sm:inline">
                  {session.user?.name?.split(" ")[0]}
                </span>
              </div>
              <button
                onClick={() => signOut()}
                className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn()}
              className="flex items-center gap-2 text-xs font-mono border border-border px-3 py-1.5 hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer"
            >
              <LogIn className="w-3 h-3" />
              Sign in
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
