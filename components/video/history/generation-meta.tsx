import { Badge } from "@/components/ui/badge";
import type { Generation } from "@/lib/data/generations";
import { cn } from "@/lib/utils";

export function GenerationMeta({ generation }: { generation: Generation }) {
  const { model, resolution, duration, aspectRatio, createdAt } = generation;
  const isInProgress = generation.status === "in-progress";

  return (
    <div className="flex flex-col gap-2 py-1">
      {isInProgress && (
        <p className="flex items-center gap-1.5 text-2xs font-semibold text-primary">
          <span aria-hidden className="size-1.5 rounded-full bg-current" />
          In progress
        </p>
      )}
      <h2 className="text-xs font-semibold">{model}</h2>
      <div className="flex flex-wrap gap-1.5">
        {[resolution, duration, aspectRatio].map((value) => (
          <Badge
            key={value}
            variant="secondary"
            className="rounded-lg px-1.5 text-[0.625rem]"
          >
            {value}
          </Badge>
        ))}
      </div>
      <p
        className={cn(
          "text-2xs text-muted-foreground",
          isInProgress && "lg:mt-auto",
        )}
      >
        {createdAt}
      </p>
    </div>
  );
}
