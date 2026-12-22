import { DownloadIcon, HeartIcon } from "lucide-react";
import { GradientArt } from "@/components/shared/gradient-art";
import { GenerationDialog } from "@/components/video/generation-dialog/generation-dialog";
import { PlayBadge } from "@/components/video/play-badge";
import { Button } from "@/components/ui/button";
import { DialogTrigger } from "@/components/ui/dialog";
import type { CompletedGeneration } from "@/lib/data/generations";

type CompletedPreviewProps = {
  generation: CompletedGeneration;
};

export function CompletedPreview({ generation }: CompletedPreviewProps) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
      <GradientArt art={generation.art} />
      <GenerationDialog generation={generation}>
        <DialogTrigger
          aria-label={`Open ${generation.model} video`}
          className="absolute inset-0 flex items-center justify-center rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset"
        >
          <PlayBadge />
        </DialogTrigger>
      </GenerationDialog>
      <div className="absolute top-2.5 right-2.5 flex gap-1.5">
        <Button
          size="icon-sm"
          aria-label="Like"
          className="bg-black/60 text-white hover:bg-black/80"
        >
          <HeartIcon />
        </Button>
        <Button
          size="icon-sm"
          aria-label="Download"
          className="bg-black/60 text-white hover:bg-black/80"
        >
          <DownloadIcon />
        </Button>
      </div>
    </div>
  );
}
