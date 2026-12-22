import { routes } from "@/lib/routes";

export type NavItem = {
  label: string;
  /** Omitted while the destination screen does not exist yet. */
  href?: string;
};

export const mainNavItems: NavItem[] = [
  { label: "Explore", href: routes.explore },
  { label: "Video", href: routes.video },
  { label: "Image" },
  { label: "Audio" },
];

export const videoModeItems: NavItem[] = [
  { label: "Create Video", href: routes.video },
  { label: "Edit Video" },
];
