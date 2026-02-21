"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CreateDebateForm } from "@/components/create-debate-form";

export default function CreatePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-20 pb-16 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <p className="font-mono text-sm text-muted-foreground">Loading...</p>
          </div>
        </div>
      </main>
    );
  }

  if (!session) return null;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-16 px-6">
        <div className="max-w-2xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors mb-10 uppercase tracking-wider"
          >
            <ArrowLeft className="w-3 h-3" />
            Back
          </Link>

          <div className="mb-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-2">
              New debate
            </p>
            <h1 className="font-mono text-3xl sm:text-4xl font-bold tracking-tighter">
              Create a Debate
            </h1>
            <p className="mt-2 text-sm text-muted-foreground max-w-md">
              Add a new debate for the community to vote on. Minimum 2 contenders required.
            </p>
          </div>

          <CreateDebateForm />
        </div>
      </div>

      <Footer />
    </main>
  );
}
