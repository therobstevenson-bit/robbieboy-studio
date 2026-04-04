import Image from "next/image";

type ProjectCoverImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Project art is SVG from `/public`; Next image optimization skips SVG by default.
 */
export function ProjectCoverImage({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: ProjectCoverImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={750}
      priority={priority}
      sizes={sizes}
      unoptimized
      className={className}
    />
  );
}
