import Link from "next/link";
import { GradientArt } from "@/components/shared/gradient-art";
import { buttonVariants } from "@/components/ui/button";
import type { Feature } from "@/lib/data/explore";
import { cn } from "@/lib/utils";

export function FeatureCard({ feature }: { feature: Feature }) {
  const { title, description, art, action } = feature;

  return (
    <article className="flex flex-col gap-2.5">
      <div className="relative flex aspect-video items-end overflow-hidden rounded-2xl p-3.5">
        <GradientArt art={art} />
        {action && (
          <Link
            href={action.href}
            className={cn(buttonVariants(), "relative")}
          >
            {action.label}
          </Link>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-sm font-bold tracking-tight uppercase">
          {title}
        </h2>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </article>
  );
}
