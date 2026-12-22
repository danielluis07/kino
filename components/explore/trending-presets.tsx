import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";
import { PresetCard } from "@/components/shared/preset-card";
import { buttonVariants } from "@/components/ui/button";
import { trendingPresets } from "@/lib/data/presets";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function TrendingPresets() {
  return (
    <section aria-labelledby="trending-presets" className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2
          id="trending-presets"
          className="font-heading text-lg font-bold tracking-tight uppercase"
        >
          Trending presets
        </h2>
        <Link
          href={routes.videoPresets}
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "-mr-2 text-xs",
          )}
        >
          View all
          <ChevronRightIcon data-icon="inline-end" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {trendingPresets.map((preset) => (
          <Link
            key={preset.id}
            href={routes.videoPresets}
            className="rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring"
          >
            <PresetCard preset={preset} className="aspect-25/32" />
          </Link>
        ))}
      </div>
    </section>
  );
}
