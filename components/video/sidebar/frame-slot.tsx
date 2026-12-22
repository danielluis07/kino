import { ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FrameSlot({ label }: { label: string }) {
  return (
    <Button
      variant="secondary"
      className="relative h-23 flex-1 flex-col gap-2 rounded-xl border-dashed border-border bg-secondary/50 pt-3 text-2xs text-muted-foreground"
    >
      <span className="absolute top-1 right-2 text-[0.625rem] font-normal">
        Optional
      </span>
      <span className="flex size-7 items-center justify-center rounded-lg bg-accent text-foreground">
        <ImageIcon className="size-3.5" />
      </span>
      {label}
    </Button>
  );
}
