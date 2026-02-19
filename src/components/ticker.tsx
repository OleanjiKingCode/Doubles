import { categories, getTopTwo } from "@/lib/data";

export function Ticker() {
  const items = categories.map((cat) => {
    const [a, b] = getTopTwo(cat);
    return `${cat.name}: ${a.name} vs ${b.name}`;
  });

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="border-y border-border bg-primary text-primary-foreground overflow-hidden py-3">
      <div className="anim-marquee flex whitespace-nowrap">
        {repeated.map((text, i) => (
          <span
            key={i}
            className="font-mono text-xs uppercase tracking-wider mx-8"
          >
            {text}
            <span className="mx-8 opacity-20">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
