import { NavLink } from "@/components/shared/nav-link";
import type { NavItem } from "@/lib/data/navigation";

const tabClassName =
  "-mb-px border-b-2 border-transparent py-2 text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:text-foreground focus-visible:underline aria-[current=page]:border-primary aria-[current=page]:font-semibold aria-[current=page]:text-foreground";

export function ModeTab({ label, href }: NavItem) {
  if (!href) {
    return (
      <button type="button" className={tabClassName}>
        {label}
      </button>
    );
  }

  return (
    <NavLink href={href} className={tabClassName}>
      {label}
    </NavLink>
  );
}
