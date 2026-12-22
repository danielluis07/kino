"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActiveRoute } from "@/lib/routes";

type NavLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  exact?: boolean;
};

/** Link that sets `aria-current="page"` when its route is active. */
export function NavLink({ href, exact, ...props }: NavLinkProps) {
  const isActive = isActiveRoute(usePathname(), href, exact);

  return (
    <Link href={href} aria-current={isActive ? "page" : undefined} {...props} />
  );
}
