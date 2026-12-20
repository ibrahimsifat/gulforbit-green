/**
 * Canopy-form drawings, one per form, so species cards show the shape a
 * contractor will receive. 80×100 grid. Strokes use pathLength=1 so the
 * `.draw` utility (globals.css) can grow them when they enter the view.
 */
export type CanopyForm = "round" | "umbrella" | "oval" | "tiered" | "flowering" | "palm" | "shrub" | "ground";

const CANOPY: Record<CanopyForm, string> = {
  round: "M40 12c9 0 15 5 17 11 7 1 12 7 11 14-1 8-8 13-16 13H28c-8 0-15-5-16-13-1-7 4-13 11-14 2-6 8-11 17-11Z",
  umbrella: "M8 36c2-8 12-13 22-14 4-4 16-4 20 0 10 1 20 6 22 14 1 4-3 6-8 6H16c-5 0-9-2-8-6Z",
  oval: "M40 6c10 0 17 11 17 24S50 56 40 56 23 43 23 30 30 6 40 6Z",
  tiered: "M40 10c6 0 10 2 12 5H28c2-3 6-5 12-5Zm-22 15c4-5 12-8 22-8s18 3 22 8H18Zm-8 14c5-6 16-10 30-10s25 4 30 10H10Z",
  flowering: "M40 12c9 0 15 5 17 11 7 1 12 7 11 14-1 8-8 13-16 13H28c-8 0-15-5-16-13-1-7 4-13 11-14 2-6 8-11 17-11Z",
  palm: "M42 22c-8-8-20-10-30-6 9 2 18 5 28 9-11-1-21 3-28 11 11-5 20-6 28-6-6 5-9 13-9 21 4-7 9-13 13-17 2 6 8 11 15 13-4-6-6-12-6-17 7 3 14 10 17 16 0-9-6-16-14-20 8-1 15 1 22 5-6-7-15-10-25-8 6-4 14-6 21-4-9-5-20-4-29 3Z",
  shrub: "M14 78c-6 0-9-6-6-11 2-4 6-5 9-4 0-6 6-10 12-9 2-5 8-7 13-5 4-3 11-2 13 3 6-1 11 3 11 9 5 0 8 5 6 10-1 4-5 7-9 7H14Z",
  ground: "M6 90c4-7 10-8 14-4 3-6 10-7 14-2 4-6 11-6 15-1 4-5 11-4 14 1 4-3 9-1 11 4v2H6Z",
};

const TRUNK: Record<CanopyForm, string> = {
  round: "M40 96V50m0 12-8-8m8 4 7-7",
  umbrella: "M40 96V60m0 0-14-18m14 18 15-18m-15 6V40",
  oval: "M40 96V56m0 8-6-6",
  tiered: "M40 96V12",
  flowering: "M40 96V50m0 12-8-8m8 4 7-7",
  palm: "M40 96c2-22 3-46 2-70",
  shrub: "M40 96V80m-10 16 4-12m16 12-4-12",
  ground: "M40 96v-4",
};

const FLOWERS = [
  [26, 26], [38, 20], [50, 25], [58, 33], [20, 38], [33, 34], [46, 38], [60, 44], [28, 46], [41, 47],
];

export function Silhouette({ form, flower, className = "h-24 w-20" }: { form: CanopyForm; flower?: string; className?: string }) {
  const dots = form === "shrub" ? FLOWERS.map(([x, y]) => [x, 60 + (y - 20) * 0.6]) : form === "ground" ? FLOWERS.slice(0, 6).map(([x], i) => [x, 86 + (i % 2) * 3]) : FLOWERS;
  return (
    <svg viewBox="0 0 80 100" className={`draw ${className}`} data-reveal-draw aria-hidden>
      <path d={CANOPY[form]} pathLength={1} fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={2} strokeLinejoin="round" style={{ ["--dur" as string]: "1100ms" }} />
      <path d={TRUNK[form]} pathLength={1} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" style={{ ["--d" as string]: 300 }} />
      {(form === "flowering" || (form === "shrub" && flower) || (form === "ground" && flower)) &&
        dots.map(([x, y], i) => <circle key={i} className="leaf" cx={x} cy={y} r={2.6} fill={flower ?? "#E9B949"} style={{ ["--d" as string]: 900 + i * 50 }} />)}
      <line x1="18" y1="96" x2="62" y2="96" pathLength={1} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}
