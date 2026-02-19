import Link from "next/link";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeMap = {
    sm: { box: "w-8 h-8", fontSize: "text-base" },
    md: { box: "w-10 h-10", fontSize: "text-xl" },
    lg: { box: "w-16 h-16", fontSize: "text-3xl" },
  };

  const s = sizeMap[size];

  return (
    <Link href="/" className="flex items-center gap-2.5 group">
      <div
        className={`${s.box} bg-primary text-primary-foreground flex items-center justify-center select-none group-hover:scale-105 transition-transform font-mono font-bold ${s.fontSize}`}
        style={{ borderRadius: "60% 40% 70% 30% / 40% 60% 30% 70%" }}
      >
        2
      </div>
      <span className="font-mono text-base font-bold tracking-tighter">
        DOUBLES
      </span>
    </Link>
  );
}
