import { CompletedPreview } from "@/components/video/history/completed-preview";
import { GenerationMeta } from "@/components/video/history/generation-meta";
import { PendingPreview } from "@/components/video/history/pending-preview";
import type { Generation } from "@/lib/data/generations";

export function GenerationRow({ generation }: { generation: Generation }) {
  return (
    <li className="grid gap-x-3.5 gap-y-2 md:grid-cols-[minmax(0,1fr)_8.25rem]">
      {generation.status === "in-progress" ? (
        <PendingPreview progress={generation.progress} />
      ) : (
        <CompletedPreview generation={generation} />
      )}
      <GenerationMeta generation={generation} />
    </li>
  );
}
