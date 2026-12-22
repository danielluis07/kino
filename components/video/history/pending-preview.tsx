import { ProgressRing } from "@/components/video/history/progress-ring";
import { Button } from "@/components/ui/button";
import { Progress, ProgressValue } from "@/components/ui/progress";

export function PendingPreview({ progress }: { progress: number }) {
  return (
    <div className="flex h-64 w-full flex-col items-center justify-center gap-3 rounded-2xl border bg-card bg-radial from-primary/10 to-transparent to-65% p-4 text-center md:aspect-video md:h-auto">
      <ProgressRing />
      <div className="mt-2 flex flex-col gap-1">
        <p className="font-heading text-base font-bold tracking-tight uppercase">
          Generating your video
        </p>
        <p className="text-xs text-muted-foreground">
          Usually takes 1–2 minutes. You can keep creating.
        </p>
      </div>
      <Progress
        value={progress}
        aria-label="Generation progress"
        className="w-full max-w-67 flex-nowrap items-center **:data-[slot=progress-track]:h-1"
      >
        <ProgressValue className="order-last text-xs font-semibold text-foreground" />
      </Progress>
      <Button variant="secondary" size="sm" className="text-xs font-semibold">
        Cancel
      </Button>
    </div>
  );
}
