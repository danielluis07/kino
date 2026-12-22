import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type StepCardProps = {
  title: string;
  description: string;
  /** Styles for the illustration frame. */
  className?: string;
  children: ReactNode;
};

export function StepCard({
  title,
  description,
  className,
  children,
}: StepCardProps) {
  return (
    <li className="flex flex-col gap-3.5">
      <div
        aria-hidden
        className={cn(
          "relative flex h-52 items-center justify-center overflow-hidden rounded-2xl bg-card",
          className,
        )}
      >
        {children}
      </div>
      <div className="flex flex-col gap-1.5">
        <h2 className="font-heading text-sm font-bold tracking-tight uppercase">
          {title}
        </h2>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </li>
  );
}
