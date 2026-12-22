import { PlayIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function PlayBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative flex size-12 items-center justify-center rounded-full bg-black/60 text-white",
        className,
      )}
    >
      <PlayIcon aria-hidden className="size-1/3 fill-current" />
    </span>
  );
}
