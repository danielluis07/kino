import Link from "next/link";
import { XIcon } from "lucide-react";
import { SearchField } from "@/components/shared/search-field";
import { PresetGrid } from "@/components/video/presets/preset-grid";
import { PresetModelTabs } from "@/components/video/presets/preset-model-tabs";
import { buttonVariants } from "@/components/ui/button";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { presetModels } from "@/lib/data/presets";
import { routes } from "@/lib/routes";

export function PresetBrowser() {
  return (
    <Tabs
      defaultValue={presetModels[0].id}
      className="@container min-h-0 flex-1 gap-0 px-3.5"
    >
      <h1 className="sr-only">Presets</h1>
      <div className="flex shrink-0 flex-col-reverse justify-between gap-2 py-2.5 @3xl:flex-row @3xl:items-center">
        <PresetModelTabs />
        <div className="flex shrink-0 items-center gap-2">
          <SearchField label="Search presets" className="@3xl:w-44" />
          <Link
            href={routes.video}
            aria-label="Close presets"
            className={buttonVariants({ variant: "secondary", size: "icon" })}
          >
            <XIcon />
          </Link>
        </div>
      </div>
      {presetModels.map(({ id }) => (
        <TabsContent
          key={id}
          value={id}
          className="min-h-0 overflow-y-auto pb-3.5"
        >
          <PresetGrid />
        </TabsContent>
      ))}
    </Tabs>
  );
}
