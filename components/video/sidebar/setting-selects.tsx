import { SettingSelect } from "@/components/video/sidebar/setting-select";
import { videoSettings } from "@/lib/data/video";

export function SettingSelects() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {videoSettings.map((setting) => (
        <SettingSelect key={setting.id} setting={setting} />
      ))}
    </div>
  );
}
