import { GradientArt } from "@/components/shared/gradient-art";
import type { Preset } from "@/lib/data/presets";
import { cn } from "@/lib/utils";

type PresetCardProps = {
  preset: Preset;
  isSelected?: boolean;
  className?: string;
};

export function PresetCard({ preset, isSelected, className }: PresetCardProps) {
  return (
    <span
      className={cn(
        "relative flex aspect-3/4 w-full items-end overflow-hidden rounded-2xl p-3 ring-1 ring-border ring-inset",
        className,
      )}
    >
      <GradientArt art={preset.art} />
      <span className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-background/90" />
      {isSelected && (
        <span className="absolute inset-0 rounded-2xl border-2 border-primary" />
      )}
      <span
        className={cn(
          "relative truncate font-heading text-base font-bold tracking-tight uppercase",
          isSelected && "text-primary",
        )}
      >
        {preset.name}
      </span>
    </span>
  );
}
