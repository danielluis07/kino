import { GradientArt } from "@/components/shared/gradient-art";
import { PlayBadge } from "@/components/video/play-badge";
import { StepCard } from "@/components/video/how-it-works/step-card";

const resultArt =
  "linear-gradient(120deg, #1b2550, #d9304f 40%, #f3b52f 65%, #1f2a52)";

export function ResultStep() {
  return (
    <StepCard
      title="Get video"
      description="Click generate to create your final animated video!"
      className="bg-black p-4.5"
    >
      <div className="relative flex size-full items-center justify-center overflow-hidden rounded-xl border-2 border-foreground">
        <GradientArt art={resultArt} />
        <PlayBadge className="size-10" />
      </div>
    </StepCard>
  );
}
