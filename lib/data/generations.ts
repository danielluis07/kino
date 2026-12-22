type GenerationBase = {
  id: string;
  model: string;
  resolution: string;
  duration: string;
  aspectRatio: string;
  createdAt: string;
};

export type PendingGeneration = GenerationBase & {
  status: "in-progress";
  progress: number;
};

export type CompletedGeneration = GenerationBase & {
  status: "completed";
  author: string;
  prompt: string;
  preset: string;
  /** CSS gradient standing in for the generated video. */
  art: string;
  playback: { elapsed: string; total: string; percent: number };
};

export type Generation = PendingGeneration | CompletedGeneration;

export const generations: Generation[] = [
  {
    id: "lighthouse",
    status: "in-progress",
    progress: 42,
    model: "Aurora 2.0",
    resolution: "1080p",
    duration: "8.0s",
    aspectRatio: "16:9",
    createdAt: "Just now",
  },
  {
    id: "sailboat",
    status: "completed",
    model: "Drift 1.5",
    resolution: "720p",
    duration: "7.0s",
    aspectRatio: "16:9",
    createdAt: "Nov 26, 2026",
    author: "mayaokafor",
    prompt:
      "A lone sailboat drifts across a still bay at sunset, the sky fading from apricot to deep indigo. Slow aerial pull-back, soft haze on the horizon.",
    preset: "General",
    art: "linear-gradient(180deg, #f2b98a, #d9705a 28%, #683e6d 55%, #1b2545 82%, #11182f)",
    playback: { elapsed: "0:03", total: "0:07", percent: 43 },
  },
];

export function getGenerationDetails(generation: CompletedGeneration) {
  return [
    { label: "Model", value: generation.model },
    { label: "Preset", value: generation.preset },
    { label: "Duration", value: generation.duration },
    {
      label: "Resolution",
      value: `${generation.resolution} · ${generation.aspectRatio}`,
    },
    { label: "Created", value: generation.createdAt },
  ];
}
