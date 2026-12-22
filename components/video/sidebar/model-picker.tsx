import { ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { videoDraft } from "@/lib/data/video";

export function ModelPicker() {
  return (
    <Button
      variant="secondary"
      className="h-12 justify-between border-border bg-card"
    >
      <span className="flex flex-col items-start">
        <span className="text-2xs leading-3.5 font-normal text-muted-foreground">
          Model
        </span>
        <span className="font-semibold">{videoDraft.model}</span>
      </span>
      <ChevronRightIcon className="text-muted-foreground" />
    </Button>
  );
}
