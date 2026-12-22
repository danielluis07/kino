import { GenerationRow } from "@/components/video/history/generation-row";
import { generations } from "@/lib/data/generations";

export function HistoryList() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-3.5 pb-3.5">
      <h1 className="sr-only">History</h1>
      <ul className="flex flex-col gap-3.5">
        {generations.map((generation) => (
          <GenerationRow key={generation.id} generation={generation} />
        ))}
      </ul>
    </div>
  );
}
