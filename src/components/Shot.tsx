interface ShotProps {
  name: string;
  alt: string;
  caption: string;
  height?: number;
}

/** A real screenshot with its caption, for the guides. */
export default function Shot({ name, alt, caption, height = 640 }: ShotProps) {
  return (
    <figure className="my-10">
      <img src={`/shots/5.0/${name}.webp`} width={1280} height={height} loading="lazy" className="shot" alt={alt} />
      <figcaption className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">{caption}</figcaption>
    </figure>
  );
}
