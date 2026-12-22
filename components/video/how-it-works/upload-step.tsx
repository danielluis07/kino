import { ImageIcon } from "lucide-react";
import { GradientArt } from "@/components/shared/gradient-art";
import { StepCard } from "@/components/video/how-it-works/step-card";

const uploadArt = "linear-gradient(120deg, #ff4f6d, #7a2be0 50%, #5aa0e8)";

export function UploadStep() {
  return (
    <StepCard
      title="Add image"
      description="Upload or generate an image to start your animation"
      className="flex-col gap-2 border border-dashed"
    >
      <ImageIcon className="size-5" />
      <p className="font-heading text-sm font-bold tracking-tight uppercase">
        Upload image
      </p>
      <p className="text-2xs text-muted-foreground">or paste from clipboard</p>
      <div className="absolute -bottom-8 left-5 h-16 w-29 -rotate-7 overflow-hidden rounded-lg border border-primary">
        <GradientArt art={uploadArt} />
      </div>
    </StepCard>
  );
}
