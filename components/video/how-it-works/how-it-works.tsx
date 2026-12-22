import { PresetStep } from "@/components/video/how-it-works/preset-step";
import { ResultStep } from "@/components/video/how-it-works/result-step";
import { UploadStep } from "@/components/video/how-it-works/upload-step";

export function HowItWorks() {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-4 pt-8 pb-10 sm:px-10.5 lg:pt-16">
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-bold tracking-tighter text-balance uppercase sm:text-4xl">
          Make videos in one click
        </h1>
        <p className="text-sm text-muted-foreground">
          250+ presets for camera control, framing, and high-quality VFX – or
          use the general preset for manual control.
        </p>
      </div>
      <ol className="grid gap-x-5 gap-y-8 md:grid-cols-[1fr_1.17fr_1fr]">
        <UploadStep />
        <PresetStep />
        <ResultStep />
      </ol>
    </div>
  );
}
