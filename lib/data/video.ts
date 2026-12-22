import {
  ClockIcon,
  GemIcon,
  RectangleHorizontalIcon,
  type LucideIcon,
} from "lucide-react";

export type VideoSetting = {
  id: string;
  label: string;
  icon: LucideIcon;
  defaultValue: string;
  options: string[];
};

export const videoDraft = {
  preset: "General",
  model: "Aurora 2.0",
  cost: 30,
  art: "linear-gradient(160deg, #15181b, #232b33 35%, #7a5c42 72%, #1f2022)",
};

export const frameSlots = ["Start frame", "End frame"];

export const videoSettings: VideoSetting[] = [
  {
    id: "duration",
    label: "Duration",
    icon: ClockIcon,
    defaultValue: "8s",
    options: ["4s", "6s", "8s"],
  },
  {
    id: "aspect-ratio",
    label: "Aspect ratio",
    icon: RectangleHorizontalIcon,
    defaultValue: "16:9",
    options: ["16:9", "9:16", "1:1"],
  },
  {
    id: "resolution",
    label: "Resolution",
    icon: GemIcon,
    defaultValue: "1080p",
    options: ["720p", "1080p"],
  },
];
