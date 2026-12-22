import type { ReactNode } from "react";

export function VideoPanel({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-3xl border bg-panel">
      {children}
    </main>
  );
}
