import {
  AudioLinesIcon,
  ImageIcon,
  ScissorsIcon,
  VideoIcon,
  type LucideIcon,
} from "lucide-react";
import { routes } from "@/lib/routes";

export type Feature = {
  title: string;
  description: string;
  art: string;
  action?: { label: string; href: string };
};

export type Tool = {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Omitted while the destination screen does not exist yet. */
  href?: string;
  isNew?: boolean;
};

export const features: Feature[] = [
  {
    title: "Aurora 2.0 is here",
    description: "Cinematic 1080p video with native audio, from a single prompt",
    art: "linear-gradient(135deg, #0a0f2c, #28348f 40%, #e0457b 80%, #f8b26a)",
    action: { label: "Try now", href: routes.video },
  },
  {
    title: "Start and end frames",
    description:
      "Pin the first and last shot, and let the model direct what happens between",
    art: "linear-gradient(200deg, #f8e0b5, #e29046 40%, #8a2c38 75%, #2a101c)",
  },
  {
    title: "250+ camera presets",
    description: "Dolly zooms, FPV drones and bullet time, applied in one click",
    art: "linear-gradient(160deg, #cdebe5, #4fa3a6 40%, #1f4e5f 75%, #0c1a20)",
  },
];

export const tools: Tool[] = [
  {
    title: "Create Video",
    description: "Turn a prompt or image into video",
    icon: VideoIcon,
    href: routes.video,
    isNew: true,
  },
  {
    title: "Edit Video",
    description: "Restyle, extend or swap elements",
    icon: ScissorsIcon,
  },
  {
    title: "Image",
    description: "Generate stills to use as frames",
    icon: ImageIcon,
  },
  {
    title: "Audio",
    description: "Add voice, music and sound effects",
    icon: AudioLinesIcon,
  },
];
