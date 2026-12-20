/** Line tree that draws itself once on load (hero). Decorative. */
export function HeroTree({ className = "" }: { className?: string }) {
  const leaves: [number, number, number, number][] = [
    [96, 92, -35, 700], [140, 70, 25, 800], [70, 132, -60, 900], [168, 116, 55, 950], [118, 112, -10, 1000], [190, 82, 40, 1050], [52, 100, -45, 1100],
  ];
  return (
    <svg viewBox="0 0 240 300" className={`draw text-leaf-300 ${className}`} aria-hidden>
      <path d="M120 292V170c0-22-8-34-24-46M120 200c0-26 12-44 34-58M120 170c-4-30-26-50-52-56M154 142c10-14 26-24 42-30M96 124c-12-10-28-16-44-18M120 230c-10-4-22-4-34 2" pathLength={1} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" style={{ ["--dur" as string]: "1400ms" }} />
      <path d="M62 292h116" pathLength={1} stroke="currentColor" strokeOpacity={0.5} strokeWidth={3} strokeLinecap="round" strokeDasharray="0.1 9" />
      {leaves.map(([x, y, r, d]) => (
        <path key={`${x}-${y}`} className="leaf" d={`M${x} ${y}c0-12 8-20 22-22 0 14-8 22-22 22Z`} fill="currentColor" fillOpacity={0.85} transform={`rotate(${r} ${x} ${y})`} style={{ ["--d" as string]: d }} />
      ))}
    </svg>
  );
}
