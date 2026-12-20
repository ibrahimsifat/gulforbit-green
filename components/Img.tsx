/** Nursery photo with a 480/960 WebP srcset (files in public/images/nursery). Photos are 3:4 portrait. */
export function Img({ name, alt, className = "", priority = false, sizes = "(min-width: 768px) 33vw, 100vw" }: { name: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  const base = `/images/nursery/${name}`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}-960.webp`}
      srcSet={`${base}-480.webp 480w, ${base}-960.webp 960w`}
      sizes={sizes}
      alt={alt}
      width={960}
      height={1280}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}
