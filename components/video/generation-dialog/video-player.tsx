import { MaximizeIcon, PauseIcon, Volume1Icon } from "lucide-react";
import { GradientArt } from "@/components/shared/gradient-art";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import type { CompletedGeneration } from "@/lib/data/generations";

export function VideoPlayer({ generation }: { generation: CompletedGeneration }) {
  const { art, playback } = generation;

  return (
    <div className="pointer-events-auto relative mx-auto flex aspect-video w-full max-w-[calc((100dvh-4rem)*16/9)] items-end overflow-hidden rounded-2xl">
      <GradientArt art={art} />
      <div className="relative flex w-full items-center gap-2 bg-linear-to-b from-transparent to-black/60 p-3 pt-8 text-white">
        <Button variant="ghost" size="icon-sm" aria-label="Pause">
          <PauseIcon className="fill-current" />
        </Button>
        <span className="text-2xs font-semibold tabular-nums">
          {playback.elapsed} / {playback.total}
        </span>
        <Slider
          aria-label="Seek"
          defaultValue={[playback.percent]}
          className="mx-1 min-w-0 flex-1 **:data-[slot=slider-range]:bg-white **:data-[slot=slider-thumb]:size-3 **:data-[slot=slider-thumb]:not-focus-within:not-hover:opacity-0 **:data-[slot=slider-track]:bg-white/30"
        />
        <Button variant="ghost" size="icon-sm" aria-label="Mute">
          <Volume1Icon />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Full screen">
          <MaximizeIcon />
        </Button>
      </div>
    </div>
  );
}
