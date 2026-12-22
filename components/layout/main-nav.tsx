import { NavPill } from "@/components/shared/nav-pill";
import { mainNavItems } from "@/lib/data/navigation";

export function MainNav() {
  return (
    <nav
      aria-label="Main"
      className="order-last flex w-full gap-1 md:order-none md:w-auto"
    >
      {mainNavItems.map(({ label, href }) => (
        <NavPill key={label} href={href}>
          {label}
        </NavPill>
      ))}
    </nav>
  );
}
