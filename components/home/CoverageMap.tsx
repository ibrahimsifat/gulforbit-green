import type { Locale } from "@/lib/i18n";
import { HOME_V1 } from "@/content/home";

/**
 * Stylised coverage map: not to scale. Riyadh (nursery) and Al-Kharj to its
 * south-east, a route that draws in, and faint arrows for "beyond".
 * Replace the Riyadh dot position when the owner sends the nursery pin.
 */
export function CoverageMap({ locale }: { locale: Locale }) {
  const L = HOME_V1.mapLabels;
  const rx = 170, ry = 150, kx = 250, ky = 255;
  return (
    <svg viewBox="0 0 400 360" className="draw h-auto w-full" role="img" aria-label={`${L.riyadh[locale]} — ${L.kharj[locale]}`}>
      <rect width="400" height="360" rx="16" fill="#0E3B2C" />
      {[60, 100, 140, 180, 220].map((r, i) => (
        <ellipse key={r} cx="200" cy="190" rx={r * 1.15} ry={r * 0.82} fill="none" stroke="#A8D98A" strokeOpacity={0.09 + i * 0.01} strokeWidth="1.2" />
      ))}
      {/* "beyond" arrows */}
      {[[rx, ry, 60, 40], [rx, ry, 330, 70], [rx, ry, 60, 320], [kx, ky, 360, 330]].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#A8D98A" strokeOpacity={0.22} strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round" />
      ))}
      <path d={`M${rx} ${ry} C ${rx + 10} ${ry + 60}, ${kx - 50} ${ky - 40}, ${kx} ${ky}`} pathLength={1} fill="none" stroke="#A8D98A" strokeWidth="3" strokeLinecap="round" style={{ ["--dur" as string]: "1600ms", ["--d" as string]: 300 }} />
      {/* Al-Kharj */}
      <circle cx={kx} cy={ky} r="7" fill="#A8D98A" />
      <text x={kx} y={ky + 30} fill="#DDF2C8" fontSize="15" fontWeight="600" textAnchor="middle" style={{ fontFamily: "var(--font-display)" }}>{L.kharj[locale]}</text>
      {/* Riyadh nursery */}
      <circle className="pulse" cx={rx} cy={ry} r="10" fill="#3E9B5B" />
      <circle cx={rx} cy={ry} r="10" fill="#3E9B5B" stroke="#DDF2C8" strokeWidth="3" />
      <path d={`M${rx} ${ry + 4}v-7m0 0c0-4 3-6 6-6 0 4-3 6-6 6Z`} stroke="#fff" strokeWidth="1.6" fill="#fff" strokeLinecap="round" />
      <text x={rx} y={ry - 22} fill="#fff" fontSize="16" fontWeight="700" textAnchor="middle" style={{ fontFamily: "var(--font-display)" }}>{L.riyadh[locale]}</text>
    </svg>
  );
}
