import { SparkleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { videoDraft } from "@/lib/data/video";

export function GenerateButton() {
  return (
    <Button variant="cta" size="xl" className="mb-1">
      Generate
      <span className="flex items-center gap-1">
        <SparkleIcon aria-hidden className="size-3 fill-current" />
        {videoDraft.cost}
        <span className="sr-only">credits</span>
      </span>
    </Button>
  );
}
