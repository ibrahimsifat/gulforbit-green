"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { IconArrow, IconClose } from "@/components/icons";
import { Img } from "@/components/Img";
import type { Locale } from "@/lib/i18n";

type Photo = { image: string; alt: { ar: string; en: string } };
const T = { ar: { open: "عرض الصورة", close: "إغلاق", prev: "السابقة", next: "التالية" }, en: { open: "View photo", close: "Close", prev: "Previous", next: "Next" } };

/** Masonry gallery + full-screen viewer (native <dialog>): arrows, keys, swipe, captions. */
export function Gallery({ photos, locale }: { photos: Photo[]; locale: Locale }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState<number | null>(null);
  const t = T[locale];
  const rtl = locale === "ar";
  const go = useCallback((d: number) => setI((cur) => (cur === null ? cur : (cur + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (i !== null && !d.open) d.showModal();
    if (i === null && d.open) d.close();
  }, [i]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (i === null) return;
      // "Forward" follows reading direction: ArrowLeft advances in Arabic.
      if (e.key === "ArrowRight") go(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go, rtl]);

  const startX = useRef<number | null>(null);
  const current = i === null ? null : photos[i];

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 lg:columns-4">
        {photos.map((p, n) => (
          <li key={p.image} className="mb-3 break-inside-avoid" data-reveal style={{ ["--i" as string]: n % 4 }}>
            <button type="button" onClick={() => setI(n)} className="group relative block w-full overflow-hidden rounded-media" aria-label={`${t.open}: ${p.alt[locale]}`}>
              <Img name={p.image} alt={p.alt[locale]} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="w-full transition-transform duration-500 group-hover:scale-[1.04]" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-forest-900/90 to-transparent p-3 pt-8 text-start text-sm text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">{p.alt[locale]}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        onClose={() => setI(null)}
        className="m-0 h-full max-h-none w-full max-w-none bg-forest-900/95 p-0 text-white backdrop:bg-forest-900/80"
        aria-label={current?.alt[locale]}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 50) go((dx < 0 ? 1 : -1) * (rtl ? -1 : 1));
        }}
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-4">
              <span className="num text-sm text-leaf-100/80" dir="ltr">{(i ?? 0) + 1} / {photos.length}</span>
              <button type="button" onClick={() => setI(null)} className="rounded-tag p-2 hover:bg-white/10" aria-label={t.close}><IconClose className="h-7 w-7" /></button>
            </div>
            <figure className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={current.image} src={`/images/nursery/${current.image}-960.webp`} alt={current.alt[locale]} className="rise max-h-full min-h-0 w-auto max-w-full rounded-media object-contain" />
              <figcaption className="mt-4 text-center text-leaf-100">{current.alt[locale]}</figcaption>
            </figure>
            <div className="pointer-events-none absolute inset-y-0 inset-x-2 flex items-center justify-between md:inset-x-6">
              <button type="button" onClick={() => go(-1)} className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={t.prev}><IconArrow className="h-6 w-6 rotate-180" /></button>
              <button type="button" onClick={() => go(1)} className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={t.next}><IconArrow className="h-6 w-6" /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
