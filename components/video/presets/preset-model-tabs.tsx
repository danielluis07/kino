import { NewBadge } from "@/components/shared/new-badge";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { presetModels } from "@/lib/data/presets";

export function PresetModelTabs() {
  return (
    <div className="min-w-0 overflow-x-auto pb-1.5">
      <TabsList variant="line" aria-label="Models" className="gap-5 px-0">
        {presetModels.map(({ id, name, isNew }) => (
          <TabsTrigger
            key={id}
            value={id}
            className="flex-none px-0 after:bg-primary data-active:font-semibold"
          >
            {name}
            {isNew && <NewBadge />}
          </TabsTrigger>
        ))}
      </TabsList>
    </div>
  );
}
