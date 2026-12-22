import { GradientArt } from "@/components/shared/gradient-art";
import { StepCard } from "@/components/video/how-it-works/step-card";

const previousArt = "linear-gradient(180deg, #33312e, #1d1b19)";
const selectedArt = "linear-gradient(170deg, #c5d3c0, #6f9468 45%, #2c4632)";
const nextArt = "linear-gradient(180deg, #2a303b, #171a22)";

export function PresetStep() {
  return (
    <StepCard
      title="Choose preset"
      description="Pick a preset to control your image movement"
      className="gap-2.5"
    >
      <div className="relative h-33 flex-1 overflow-hidden rounded-lg">
        <GradientArt art={previousArt} />
      </div>
      <div className="relative h-41 w-29 shrink-0 overflow-hidden rounded-xl border border-primary">
        <GradientArt art={selectedArt} />
      </div>
      <div className="relative h-33 flex-1 overflow-hidden rounded-lg">
        <GradientArt art={nextArt} />
      </div>
    </StepCard>
  );
}
