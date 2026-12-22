export const routes = {
  explore: "/",
  video: "/video",
  videoHowItWorks: "/video/how-it-works",
  videoPresets: "/video/presets",
} as const;

export function isActiveRoute(pathname: string, href: string, exact = false) {
  if (exact || href === "/") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
