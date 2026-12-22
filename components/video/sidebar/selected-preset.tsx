import Link from "next/link";
import { PencilIcon } from "lucide-react";
import { GradientArt } from "@/components/shared/gradient-art";
import { buttonVariants } from "@/components/ui/button";
import { videoDraft } from "@/lib/data/video";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function SelectedPreset() {
  return (
    <div className="relative flex h-26 shrink-0 flex-col justify-end overflow-hidden rounded-2xl border p-3">
      <GradientArt art={videoDraft.art} />
      <Link
        href={routes.videoPresets}
        className={cn(
          buttonVariants({ variant: "secondary", size: "xs" }),
          "absolute top-2 right-2 bg-background/70 font-semibold",
        )}
      >
        <PencilIcon data-icon="inline-start" />
        Change
      </Link>
      <p className="relative font-heading text-base leading-tight font-bold tracking-tight text-primary uppercase">
        {videoDraft.preset}
      </p>
      <p className="relative text-2xs">{videoDraft.model}</p>
    </div>
  );
}
