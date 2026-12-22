import { FeatureGrid } from "@/components/explore/feature-grid";
import { ToolGrid } from "@/components/explore/tool-grid";
import { TrendingPresets } from "@/components/explore/trending-presets";

export default function ExplorePage() {
  return (
    <main className="flex flex-col gap-6 px-3.5 pt-2 pb-4">
      <h1 className="sr-only">Explore</h1>
      <FeatureGrid />
      <ToolGrid />
      <TrendingPresets />
    </main>
  );
}
