import type { ReactNode } from "react";
import { NavLink } from "@/components/shared/nav-link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavPillProps = {
  href?: string;
  exact?: boolean;
  children: ReactNode;
};

const pillClassName =
  "px-2.5 text-muted-foreground aria-[current=page]:bg-secondary aria-[current=page]:font-semibold aria-[current=page]:text-foreground";

export function NavPill({ href, exact, children }: NavPillProps) {
  if (!href) {
    return (
      <Button variant="ghost" className={pillClassName}>
        {children}
      </Button>
    );
  }

  return (
    <NavLink
      href={href}
      exact={exact}
      className={cn(buttonVariants({ variant: "ghost" }), pillClassName)}
    >
      {children}
    </NavLink>
  );
}
