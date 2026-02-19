import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo size="sm" />
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Doubles
        </p>
      </div>
    </footer>
  );
}
