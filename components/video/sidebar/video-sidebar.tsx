import { FrameSlots } from "@/components/video/sidebar/frame-slots";
import { GenerateButton } from "@/components/video/sidebar/generate-button";
import { ModeTabs } from "@/components/video/sidebar/mode-tabs";
import { ModelPicker } from "@/components/video/sidebar/model-picker";
import { PromptField } from "@/components/video/sidebar/prompt-field";
import { SelectedPreset } from "@/components/video/sidebar/selected-preset";
import { SettingSelects } from "@/components/video/sidebar/setting-selects";

export function VideoSidebar() {
  return (
    <aside
      aria-label="Video settings"
      className="flex shrink-0 flex-col gap-2 lg:w-71 lg:overflow-y-auto"
    >
      <ModeTabs />
      <SelectedPreset />
      <FrameSlots />
      <PromptField />
      <ModelPicker />
      <SettingSelects />
      <GenerateButton />
    </aside>
  );
}
