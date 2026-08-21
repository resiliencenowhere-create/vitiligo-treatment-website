interface Props {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Reusable treatment illustration frame.
 *
 * The frame's own footprint (`aspect-[16/7]`) is fixed and matches the
 * standard treatment-block illustration container used across the section —
 * it never changes based on the source asset. The image inside scales with
 * `object-fit: contain` to fill as much of that fixed frame as possible
 * while staying fully visible (no cropping or stretching) and centered.
 * Drop-in replacement for the generic placeholder used across treatment
 * blocks; reusable for any future asset.
 */
export default function TreatmentIllustrationImage({ src, alt, className = '' }: Props) {
  return (
    <div
      className={`relative aspect-[16/7] w-full rounded-2xl border border-navy-100 bg-white overflow-hidden ${className}`}
    >
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-contain" loading="lazy" />
    </div>
  );
}
