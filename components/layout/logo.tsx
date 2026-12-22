import Link from "next/link";
import { CircleDotIcon } from "lucide-react";
import { routes } from "@/lib/routes";

export function Logo() {
  return (
    <Link
      href={routes.explore}
      className="flex items-center gap-2 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
    >
      <span className="flex size-7 items-center justify-center rounded-lg bg-foreground text-background">
        <CircleDotIcon aria-hidden className="size-4.5" strokeWidth={2.75} />
      </span>
      <span className="font-heading text-base font-bold tracking-tight">
        Kino
      </span>
    </Link>
  );
}
