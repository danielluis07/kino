import type { Metadata } from "next";
import { PresetBrowser } from "@/components/video/presets/preset-browser";

export const metadata: Metadata = { title: "Presets" };

export default function PresetsPage() {
  return <PresetBrowser />;
}
