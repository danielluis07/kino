import {
  DownloadIcon,
  EllipsisIcon,
  ForwardIcon,
  HeartIcon,
  ImageIcon,
  Repeat2Icon,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function GenerationActions() {
  return (
    <div className="mt-auto flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-2">
        <Button variant="cta" size="xl">
          <Repeat2Icon data-icon="inline-start" />
          Recreate
        </Button>
        <Button variant="secondary" size="xl" className="font-semibold">
          <ImageIcon data-icon="inline-start" />
          Reference
        </Button>
      </div>
      <div className="flex gap-2">
        <Button variant="secondary" size="xl" className="flex-1 font-semibold">
          <DownloadIcon data-icon="inline-start" />
          Download
        </Button>
        <Button variant="secondary" size="icon-xl" aria-label="Like">
          <HeartIcon />
        </Button>
        <Button variant="secondary" size="icon-xl" aria-label="Share">
          <ForwardIcon />
        </Button>
        <Button variant="secondary" size="icon-xl" aria-label="More actions">
          <EllipsisIcon />
        </Button>
      </div>
    </div>
  );
}
