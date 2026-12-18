import Image, { type ImageProps } from "next/image";

/**
 * next/image with one tweak: SVG renders are served as-is (the optimizer
 * does not process SVG), photos go through the normal optimization pipeline.
 */
export function NovaImage({ alt, ...props }: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  return <Image quality={80} alt={alt} {...props} unoptimized={props.unoptimized ?? src.endsWith(".svg")} />;
}
