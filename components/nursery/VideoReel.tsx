import type { Locale } from "@/lib/i18n";

/**
 * Nursery walk-through videos. preload="metadata" + #t=0.1 shows the first
 * frame as the poster without downloading the file; nothing autoplays.
 */
const VIDEOS = ["nursery-walk-1", "nursery-walk-2", "nursery-walk-3", "nursery-walk-4"];

export function VideoReel({ locale }: { locale: Locale }) {
  const label = (n: number) => (locale === "ar" ? `جولة مصورة في مشتلنا (${n})` : `Video walk-through of our nursery (${n})`);
  return (
    <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
      {VIDEOS.map((v, n) => (
        <li key={v} className="w-[70%] shrink-0 snap-start md:w-auto" data-reveal style={{ ["--i" as string]: n }}>
          <figure>
            <video controls playsInline preload="metadata" className="aspect-[3/4] w-full rounded-media bg-forest-900 object-cover" aria-label={label(n + 1)}>
              <source src={`/videos/${v}.mp4#t=0.1`} type="video/mp4" />
            </video>
            <figcaption className="mt-2 text-sm text-bark-500">{label(n + 1)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
