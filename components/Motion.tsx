"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Adds `.is-in` to [data-reveal] and `.draw` elements the first time they enter
 * the viewport (styles in globals.css). One observer for the whole page; re-run
 * after client-side navigation. Elements already on screen reveal immediately.
 */
export function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in), .draw:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
