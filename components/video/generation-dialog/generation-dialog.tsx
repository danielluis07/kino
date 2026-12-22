import type { ReactNode } from "react";
import { GenerationDetails } from "@/components/video/generation-dialog/generation-details";
import { VideoPlayer } from "@/components/video/generation-dialog/video-player";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { CompletedGeneration } from "@/lib/data/generations";

type GenerationDialogProps = {
  generation: CompletedGeneration;
  /** Must include a `DialogTrigger`. */
  children: ReactNode;
};

export function GenerationDialog({
  generation,
  children,
}: GenerationDialogProps) {
  return (
    <Dialog>
      {children}
      {/* Full-screen popup lets clicks through its empty areas to the overlay. */}
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-black/85 supports-backdrop-filter:backdrop-blur-none"
        className="inset-0 flex max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto rounded-none bg-transparent p-0 shadow-none ring-0 sm:max-w-none lg:pointer-events-none lg:flex-row lg:overflow-hidden dark:ring-0"
      >
        <div className="flex shrink-0 items-center p-3.5 lg:min-w-0 lg:flex-1 lg:shrink lg:px-9">
          <VideoPlayer generation={generation} />
        </div>
        <GenerationDetails generation={generation} />
      </DialogContent>
    </Dialog>
  );
}
