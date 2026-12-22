import { ModeTab } from "@/components/video/sidebar/mode-tab";
import { videoModeItems } from "@/lib/data/navigation";

export function ModeTabs() {
  return (
    <nav aria-label="Video mode" className="flex gap-4.5 border-b">
      {videoModeItems.map((item) => (
        <ModeTab key={item.label} {...item} />
      ))}
    </nav>
  );
}
