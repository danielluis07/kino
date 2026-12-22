import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { VideoSetting } from "@/lib/data/video";

export function SettingSelect({ setting }: { setting: VideoSetting }) {
  const { id, label, icon: Icon, defaultValue, options } = setting;

  return (
    <Select name={id} defaultValue={defaultValue}>
      <SelectTrigger
        aria-label={label}
        className="w-full border-border bg-card text-xs font-semibold data-[size=default]:h-9 [&>svg:last-child]:hidden"
      >
        <Icon className="size-3.5" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
