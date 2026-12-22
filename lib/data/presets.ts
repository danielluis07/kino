export type Preset = {
  id: string;
  name: string;
  /** CSS gradient standing in for the preset's preview media. */
  art: string;
};

export type PresetModel = {
  id: string;
  name: string;
  isNew?: boolean;
};

export const presetModels: PresetModel[] = [
  { id: "aurora-2", name: "Aurora 2.0", isNew: true },
  { id: "aurora-2-turbo", name: "Aurora 2.0 Turbo", isNew: true },
  { id: "drift-1-5-fast", name: "Drift 1.5 Fast" },
  { id: "drift-1-5", name: "Drift 1.5" },
  { id: "lumen-pro", name: "Lumen Pro" },
];

export const selectedPresetId = "general";

export const presets: Preset[] = [
  {
    id: "general",
    name: "General",
    art: "linear-gradient(160deg, #5b6e7f, #2b3640 38%, #7a5c42 72%, #2a211b)",
  },
  {
    id: "dolly-zoom",
    name: "Dolly Zoom",
    art: "linear-gradient(200deg, #f5d8c5, #c8826a 50%, #6b3f3a)",
  },
  {
    id: "neon-city",
    name: "Neon City",
    art: "linear-gradient(150deg, #2a0f4a, #e0267c 50%, #1f7a8c)",
  },
  {
    id: "crash-zoom",
    name: "Crash Zoom",
    art: "linear-gradient(160deg, #b8c6d6, #5f7b98 55%, #23374c)",
  },
  {
    id: "fpv-drone",
    name: "FPV Drone",
    art: "linear-gradient(195deg, #9dcdf0, #e8c987 50%, #5d6b3c)",
  },
  {
    id: "in-the-dark",
    name: "In the Dark",
    art: "linear-gradient(160deg, #1a1d22, #3a3f4b 55%, #6b6b6b)",
  },
  {
    id: "bullet-time",
    name: "Bullet Time",
    art: "linear-gradient(145deg, #0f3d2e, #2fa36b 50%, #a8d08d)",
  },
  {
    id: "360-orbit",
    name: "360 Orbit",
    art: "linear-gradient(200deg, #f4b430, #dd502a 52%, #4a1420)",
  },
  {
    id: "cgi-breakdown",
    name: "CGI Breakdown",
    art: "linear-gradient(165deg, #d4d9e0, #8b95a3 55%, #3a4250)",
  },
  {
    id: "handheld",
    name: "Handheld",
    art: "linear-gradient(155deg, #3a2a5c, #9068cc 55%, #c9a3d8)",
  },
  {
    id: "desert-haze",
    name: "Desert Haze",
    art: "linear-gradient(165deg, #e8d3ae, #b88b53 50%, #5b3d1f)",
  },
  {
    id: "deep-dive",
    name: "Deep Dive",
    art: "linear-gradient(200deg, #12314a, #2f80a3 50%, #8cb7ad)",
  },
  {
    id: "red-carpet",
    name: "Red Carpet",
    art: "linear-gradient(150deg, #4a0f20, #c9324e 52%, #f0a45a)",
  },
  {
    id: "overcast",
    name: "Overcast",
    art: "linear-gradient(160deg, #20252c, #4a5563 55%, #7c8794)",
  },
  {
    id: "golden-field",
    name: "Golden Field",
    art: "linear-gradient(200deg, #f5e6a0, #78a968 55%, #2f5a3c)",
  },
];

const trendingPresetIds = [
  "dolly-zoom",
  "neon-city",
  "fpv-drone",
  "bullet-time",
  "360-orbit",
  "handheld",
];

export const trendingPresets = presets.filter(({ id }) =>
  trendingPresetIds.includes(id),
);
