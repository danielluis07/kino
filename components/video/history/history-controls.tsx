import { LayoutGridIcon, Maximize2Icon, Rows2Icon } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const defaultZoom = [100];
const defaultView = ["list"];

export function HistoryControls() {
  return (
    <div className="flex items-center gap-4">
      <div className="hidden items-center gap-2 sm:flex">
        <Maximize2Icon
          aria-hidden
          className="size-3.5 text-muted-foreground"
        />
        <Slider
          aria-label="Preview size"
          defaultValue={defaultZoom}
          className="data-horizontal:w-22 **:data-[slot=slider-range]:bg-muted-foreground/30 **:data-[slot=slider-thumb]:size-3"
        />
      </div>
      <ToggleGroup
        aria-label="View"
        defaultValue={defaultView}
        spacing={1}
        className="text-muted-foreground"
      >
        <ToggleGroupItem
          value="list"
          className="aria-pressed:font-semibold aria-pressed:text-foreground"
        >
          <Rows2Icon data-icon="inline-start" />
          List
        </ToggleGroupItem>
        <ToggleGroupItem
          value="grid"
          className="aria-pressed:font-semibold aria-pressed:text-foreground"
        >
          <LayoutGridIcon data-icon="inline-start" />
          Grid
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
