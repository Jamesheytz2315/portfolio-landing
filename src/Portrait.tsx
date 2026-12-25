/*
 * Hero portrait. Swap point: a 3D or cursor-following version can replace the <img> here
 * without touching the rest of the hero, as long as it fills the same 4:5 .portrait box.
 */
export default function Portrait({ name }: { name: string }) {
  return (
    <img
      alt={`Portrait of ${name}`}
      className="portrait"
      decoding="async"
      fetchPriority="high"
      height={1000}
      src="/images/profile-cutout.webp"
      width={800}
    />
  );
}
