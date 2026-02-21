import { Loader2 } from "lucide-react";

export default function SearchLoading() {
  return (
    <main className="min-h-screen bg-background">
      <div className="pt-28 pb-16 px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-center py-20">
          <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
        </div>
      </div>
    </main>
  );
}
