import { stats } from "@/lib/data";

export default function StatsMarquee() {
  const items = [...stats, ...stats, ...stats];

  return (
    <div className="bg-oxblood text-ivory py-4 overflow-hidden border-y border-saffron/30">
      <div className="flex whitespace-nowrap animate-marquee w-max">
        {[...items, ...items].map((s, i) => (
          <div key={i} className="flex items-center mx-8 shrink-0">
            <span className="font-display text-xl italic text-saffronLight mr-2">
              {s.value}
            </span>
            <span className="eyebrow text-xs text-ivory/70">{s.label}</span>
            <span className="mx-8 text-saffron/40">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
