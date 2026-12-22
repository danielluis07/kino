import type { ReactNode } from "react";
import { BookOpenIcon, FolderIcon } from "lucide-react";
import { NavPill } from "@/components/shared/nav-pill";
import { routes } from "@/lib/routes";

/** Panel tabs shared by the studio views; `children` renders view controls. */
export function VideoToolbar({ children }: { children?: ReactNode }) {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
      <nav aria-label="Video studio" className="flex gap-1">
        <NavPill href={routes.video} exact>
          <FolderIcon data-icon="inline-start" />
          History
        </NavPill>
        <NavPill href={routes.videoHowItWorks}>
          <BookOpenIcon data-icon="inline-start" />
          How it works
        </NavPill>
      </nav>
      {children}
    </div>
  );
}
