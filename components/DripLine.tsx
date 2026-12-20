/**
 * The site's signature: a dotted irrigation line with emitters and falling
 * drops. Purely decorative. `tone` picks colours for light or dark grounds.
 */
export function DripLine({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const line = tone === "dark" ? "#3E9B5B" : "#A8D98A";
  const id = `drip-${tone}`;
  return (
    <svg className={`block h-7 w-full ${className}`} aria-hidden preserveAspectRatio="none">
      <defs>
        <pattern id={id} width="160" height="28" patternUnits="userSpaceOnUse">
          <rect x="74" y="4" width="12" height="6" rx="2" fill={line} />
          <circle className="drop" cx="80" cy="14" r="2.2" fill={line} style={{ animationDelay: "0s" }} />
        </pattern>
      </defs>
      <line x1="0" y1="7" x2="100%" y2="7" stroke={line} strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
      <rect width="100%" height="28" fill={`url(#${id})`} />
    </svg>
  );
}
