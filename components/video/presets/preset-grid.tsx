import { PresetCard } from "@/components/shared/preset-card";
import { presets, selectedPresetId } from "@/lib/data/presets";

export function PresetGrid() {
  return (
    <div className="grid grid-cols-2 gap-2.5 @lg:grid-cols-3 @3xl:grid-cols-5">
      {presets.map((preset) => (
        <button
          key={preset.id}
          type="button"
          aria-pressed={preset.id === selectedPresetId}
          className="rounded-2xl text-left outline-none focus-visible:ring-3 focus-visible:ring-ring"
        >
          <PresetCard
            preset={preset}
            isSelected={preset.id === selectedPresetId}
          />
        </button>
      ))}
    </div>
  );
}
