import { AuthorHeader } from "@/components/video/generation-dialog/author-header";
import { DetailList } from "@/components/video/generation-dialog/detail-list";
import { GenerationActions } from "@/components/video/generation-dialog/generation-actions";
import { PromptCard } from "@/components/video/generation-dialog/prompt-card";
import type { CompletedGeneration } from "@/lib/data/generations";

type GenerationDetailsProps = {
  generation: CompletedGeneration;
};

export function GenerationDetails({ generation }: GenerationDetailsProps) {
  return (
    <div className="pointer-events-auto flex flex-1 flex-col gap-3.5 border-l bg-panel p-3.5 lg:w-77 lg:flex-none lg:overflow-y-auto">
      <AuthorHeader author={generation.author} />
      <PromptCard prompt={generation.prompt} />
      <DetailList generation={generation} />
      <GenerationActions />
    </div>
  );
}
