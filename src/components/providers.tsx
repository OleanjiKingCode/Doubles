"use client";

import { useEffect, useRef } from "react";
import { SessionProvider, useSession } from "next-auth/react";
import { ThemeProvider } from "next-themes";

function VoteMigrator() {
  const { data: session, status } = useSession();
  const migrated = useRef(false);

  useEffect(() => {
    if (status !== "authenticated" || !session?.user?.id || migrated.current) return;
    migrated.current = true;

    fetch("/api/vote/migrate", { method: "POST" }).catch(() => {});
  }, [status, session]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SessionProvider>
        <VoteMigrator />
        {children}
      </SessionProvider>
    </ThemeProvider>
  );
}
