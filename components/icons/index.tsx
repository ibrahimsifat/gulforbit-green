/**
 * Gulf Orbit Green icon set (docs/design/DESIGN-PLAN.md §4).
 * 24×24 grid, 1.75 stroke, round caps/joins, currentColor. Shapes marked
 * `duo` get a 18% fill of the same colour for a soft two-tone look.
 * Directional icons take `className="rtl:-scale-x-100"` where they should mirror.
 */
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { title?: string };

function Svg({ children, title, className = "h-6 w-6", ...rest }: P & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden={title ? undefined : true} role={title ? "img" : undefined} {...rest}>
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}
const duo = { fill: "currentColor", fillOpacity: 0.18 } as const;

/* ---- Services ----------------------------------------------------------- */
export const IconSeedling = (p: P) => (
  <Svg {...p}>
    <path d="M7 14h10l-1.2 6.2a1 1 0 0 1-1 .8H9.2a1 1 0 0 1-1-.8L7 14Z" {...duo} />
    <path d="M12 14V9" />
    <path d="M12 9c0-2.6-1.8-4.2-4.6-4.2 0 2.6 1.8 4.2 4.6 4.2Z" {...duo} />
    <path d="M12 11c0-2.3 1.6-3.7 4.1-3.7 0 2.3-1.6 3.7-4.1 3.7Z" />
  </Svg>
);
export const IconShadeTree = (p: P) => (
  <Svg {...p}>
    <path d="M12 3a5 5 0 0 0-4.6 3.1A4 4 0 0 0 7.6 14h8.8a4 4 0 0 0 .2-7.9A5 5 0 0 0 12 3Z" {...duo} />
    <path d="M12 21v-7m0 3-2.3-2.3M12 16l1.8-1.8M8 21h8" />
  </Svg>
);
export const IconPalm = (p: P) => (
  <Svg {...p}>
    <path d="M12.4 21c.7-3.6.6-7.4-.4-11" />
    <path d="M12 10c-1.4-2.6-4-3.6-7-3 1.6 1.4 4 2.4 7 3Z" {...duo} />
    <path d="M12 10c1.4-2.6 4-3.6 7-3-1.6 1.4-4 2.4-7 3Z" {...duo} />
    <path d="M12 10c-.4-3-2.3-5-5-6M12 10c.4-3 2.3-5 5-6" />
    <path d="M9.5 21h6" />
  </Svg>
);
export const IconPlanting = (p: P) => (
  <Svg {...p}>
    <path d="M6 4v8.5M4.8 4h2.4M4 12.5h4V15a2 2 0 0 1-4 0v-2.5Z" {...duo} />
    <path d="M16 20v-5.5" />
    <path d="M16 15c0-2.1 1.5-3.2 3.6-3.2 0 2.1-1.5 3.2-3.6 3.2Z" {...duo} />
    <path d="M16 16.8c0-1.8-1.3-2.8-3.2-2.8 0 1.8 1.3 2.8 3.2 2.8Z" />
    <path d="M3 20h18" />
  </Svg>
);
export const IconLandscape = (p: P) => (
  <Svg {...p}>
    <circle cx="16.5" cy="9.5" r="4" {...duo} />
    <path d="M16.5 13.5V20" />
    <path d="M4 17a3 3 0 0 1 6 0" {...duo} />
    <path d="M3 20h18M9.5 20c1.2-1.6 2.6-2.6 4.2-3" />
  </Svg>
);
export const IconDrip = (p: P) => (
  <Svg {...p}>
    <path d="M3 7h18" />
    <path d="M10.5 7v3h3V7" {...duo} />
    <path d="M12 13c-1.1 1.5-1.7 2.4-1.7 3.2a1.7 1.7 0 0 0 3.4 0c0-.8-.6-1.7-1.7-3.2Z" {...duo} />
    <path d="M7 20.5h10" />
  </Svg>
);

export const IconGrass = (p: P) => (
  <Svg {...p}>
    <path d="M3 20h18" />
    <path d="M5 20c0-3 .6-6 2-8M9 20c0-4 .3-8 1.5-11M13 20c.2-3.5 1-7 3-10M17 20c.3-2.5 1.2-5 3-7" />
    <path d="M3 20c2-1.5 16-1.5 18 0" {...duo} />
  </Svg>
);
export const IconShears = (p: P) => (
  <Svg {...p}>
    <path d="M14 4 6.5 17.5M10 4l7.5 13.5" />
    <circle cx="6" cy="19" r="2.2" {...duo} />
    <circle cx="18" cy="19" r="2.2" {...duo} />
    <path d="M12 9.5 12 3" />
  </Svg>
);
export const IconRelocate = (p: P) => (
  <Svg {...p}>
    <circle cx="8" cy="7.5" r="3.5" {...duo} />
    <path d="M8 11v5M5.5 16h5l-.6 4.2a1 1 0 0 1-1 .8H7.1a1 1 0 0 1-1-.8Z" />
    <path d="M14 9h6m-2.5-2.5L20 9l-2.5 2.5" />
  </Svg>
);
export const IconSoil = (p: P) => (
  <Svg {...p}>
    <path d="M7 6c0-1 1-2 2-2h6c1 0 2 1 2 2l2 13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" {...duo} />
    <path d="M8 4.5c1.3 1 6.7 1 8 0M9 12c1-1 2.5-1 3.5 0s2.5 1 3.5 0M9 15.5c1-1 2.5-1 3.5 0s2.5 1 3.5 0" />
  </Svg>
);

/* ---- Process ------------------------------------------------------------ */
export const IconBoq = (p: P) => (
  <Svg {...p}>
    <path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" {...duo} />
    <path d="M14 3v4h4M9 12h6M9 15h6M9 18h3.5" />
  </Svg>
);
export const IconTag = (p: P) => (
  <Svg {...p}>
    <path d="M3.6 12.4 11 5h7a2 2 0 0 1 2 2v7l-7.4 7.4a2 2 0 0 1-2.8 0l-4.2-4.2a2 2 0 0 1 0-2.8Z" {...duo} />
    <circle cx="16" cy="9" r="1.3" />
    <path d="m8.5 13.5 2 2 3.5-3.5" />
  </Svg>
);
export const IconCameraLeaf = (p: P) => (
  <Svg {...p}>
    <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" {...duo} />
    <circle cx="12" cy="13" r="3.6" />
    <path d="M11 14.6c0-1.6 1-2.5 2.5-2.5 0 1.5-1 2.5-2.5 2.5Z" />
  </Svg>
);
export const IconTruckTree = (p: P) => (
  <Svg {...p}>
    <path d="M2 14h12V9h3.5l3 3.5V16H2z" {...duo} />
    <path d="M7 14v-3" />
    <circle cx="7" cy="7.5" r="3" />
    <circle cx="6.5" cy="17.5" r="1.8" />
    <circle cx="16.5" cy="17.5" r="1.8" />
  </Svg>
);
export const IconClipboardCheck = (p: P) => (
  <Svg {...p}>
    <path d="M8 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2" {...duo} />
    <rect x="8" y="3" width="8" height="4" rx="1" />
    <path d="m9 14 2 2 4-4" />
  </Svg>
);

/* ---- Specs -------------------------------------------------------------- */
export const IconRuler = (p: P) => (
  <Svg {...p}>
    <path d="M6 3v18M6 6h3M6 9h2M6 12h3M6 15h2M6 18h3" />
    <path d="M16 4v16m-2-14 2-2 2 2m-4 12 2 2 2-2" />
  </Svg>
);
export const IconPot = (p: P) => (
  <Svg {...p}>
    <path d="M5 6h14v3H5z" />
    <path d="M6 9h12l-1.4 10.1a1 1 0 0 1-1 .9H8.4a1 1 0 0 1-1-.9Z" {...duo} />
  </Svg>
);
export const IconGrowBag = (p: P) => (
  <Svg {...p}>
    <path d="M5.5 8h13M8 8V5.5M16 8V5.5" />
    <path d="M6 8c0 4 .4 8 1 12h10c.6-4 1-8 1-12" {...duo} />
  </Svg>
);
export const IconWater = (p: P) => (
  <Svg {...p}>
    <path d="M12 3c-3.5 4.5-5.5 7.5-5.5 10.5a5.5 5.5 0 0 0 11 0C17.5 10.5 15.5 7.5 12 3Z" {...duo} />
  </Svg>
);
export const IconSun = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" {...duo} />
    <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Svg>
);

/* ---- Contact ------------------------------------------------------------ */
export const IconPhone = (p: P) => (
  <Svg {...p}>
    <path d="M5 4h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" {...duo} />
  </Svg>
);
export const IconMail = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" {...duo} />
    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
  </Svg>
);
export const IconPin = (p: P) => (
  <Svg {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" {...duo} />
    <circle cx="12" cy="10" r="2.3" />
  </Svg>
);
export const IconClock = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" {...duo} />
    <path d="M12 7v5l3 2" />
  </Svg>
);
export const IconCalendar = (p: P) => (
  <Svg {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" {...duo} />
    <path d="M3.5 10h17M8 3v4m8-4v4" />
  </Svg>
);
export const IconBuilding = (p: P) => (
  <Svg {...p}>
    <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16" {...duo} />
    <path d="M15 10h4a1 1 0 0 1 1 1v10M3 21h18M8 8h3M8 12h3M8 16h3" />
  </Svg>
);
export const IconWhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={p.className ?? "h-6 w-6"} aria-hidden>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41" />
  </svg>
);

/* ---- UI ----------------------------------------------------------------- */
/** Points "forward" in reading direction: left in Arabic, right in English. */
export const IconArrow = ({ className = "h-5 w-5", ...p }: P) => (
  <Svg className={`${className} rtl:-scale-x-100`} {...p}>
    <path d="M5 12h14m-5-5 5 5-5 5" />
  </Svg>
);
export const IconChevron = (p: P) => (
  <Svg {...p}>
    <path d="m6 9 6 6 6-6" />
  </Svg>
);
export const IconPlus = (p: P) => (
  <Svg {...p}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);
export const IconMinus = (p: P) => (
  <Svg {...p}>
    <path d="M5 12h14" />
  </Svg>
);
export const IconClose = (p: P) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);
export const IconCheck = (p: P) => (
  <Svg {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);
export const IconMenu = (p: P) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </Svg>
);
/** Request list: a clipboard with a sprout, used for "قائمة الطلب". */
export const IconList = (p: P) => (
  <Svg {...p}>
    <path d="M8 4H6a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-2" {...duo} />
    <rect x="8" y="2.5" width="8" height="3.5" rx="1" />
    <path d="M9 11h6M9 14.5h6M9 18h3.5" />
  </Svg>
);
export const IconLeaf = (p: P) => (
  <Svg {...p}>
    <path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z" {...duo} />
    <path d="M5 19 13 11" />
  </Svg>
);

export const SERVICE_ICONS = {
  sprout: IconSeedling,
  trees: IconShadeTree,
  palm: IconPalm,
  shovel: IconPlanting,
  flower: IconLandscape,
  droplets: IconDrip,
  grass: IconGrass,
  shears: IconShears,
  relocate: IconRelocate,
  soil: IconSoil,
} as const;
