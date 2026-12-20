/**
 * Canopy-form drawings, one per form, so species cards show the shape a
 * contractor will receive. 80×100 grid. Strokes use pathLength=1 so the
 * `.draw` utility (globals.css) can grow them when they enter the view.
 */
export type CanopyForm = "round" | "umbrella" | "oval" | "tiered" | "flowering";

const CANOPY: Record<CanopyForm, string> = {
  round: "M40 12c9 0 15 5 17 11 7 1 12 7 11 14-1 8-8 13-16 13H28c-8 0-15-5-16-13-1-7 4-13 11-14 2-6 8-11 17-11Z",
  umbrella: "M8 36c2-8 12-13 22-14 4-4 16-4 20 0 10 1 20 6 22 14 1 4-3 6-8 6H16c-5 0-9-2-8-6Z",
  oval: "M40 6c10 0 17 11 17 24S50 56 40 56 23 43 23 30 30 6 40 6Z",
  tiered: "M40 10c6 0 10 2 12 5H28c2-3 6-5 12-5Zm-22 15c4-5 12-8 22-8s18 3 22 8H18Zm-8 14c5-6 16-10 30-10s25 4 30 10H10Z",
  flowering: "M40 12c9 0 15 5 17 11 7 1 12 7 11 14-1 8-8 13-16 13H28c-8 0-15-5-16-13-1-7 4-13 11-14 2-6 8-11 17-11Z",
};

const TRUNK: Record<CanopyForm, string> = {
  round: "M40 96V50m0 12-8-8m8 4 7-7",
  umbrella: "M40 96V60m0 0-14-18m14 18 15-18m-15 6V40",
  oval: "M40 96V56m0 8-6-6",
  tiered: "M40 96V12",
  flowering: "M40 96V50m0 12-8-8m8 4 7-7",
};

const FLOWERS = [
  [26, 26], [38, 20], [50, 25], [58, 33], [20, 38], [33, 34], [46, 38], [60, 44], [28, 46], [41, 47],
];

export function Silhouette({ form, flower = "#E9B949", className = "h-24 w-20" }: { form: CanopyForm; flower?: string; className?: string }) {
  return (
    <svg viewBox="0 0 80 100" className={`draw ${className}`} data-reveal-draw aria-hidden>
      <path d={CANOPY[form]} pathLength={1} fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={2} strokeLinejoin="round" style={{ ["--dur" as string]: "1100ms" }} />
      <path d={TRUNK[form]} pathLength={1} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" style={{ ["--d" as string]: 300 }} />
      {form === "flowering" &&
        FLOWERS.map(([x, y], i) => <circle key={i} className="leaf" cx={x} cy={y} r={2.6} fill={flower} style={{ ["--d" as string]: 900 + i * 50 }} />)}
      <line x1="18" y1="96" x2="62" y2="96" pathLength={1} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}
