import { cn } from "@/lib/utils";

type GradientArtProps = {
  art: string;
  className?: string;
};

/** Decorative stand-in for images and videos until real media is available. */
export function GradientArt({ art, className }: GradientArtProps) {
  return (
    <div
      aria-hidden
      className={cn("absolute inset-0", className)}
      style={{ backgroundImage: art }}
    />
  );
}
