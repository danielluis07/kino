import { AtSignIcon, SparklesIcon, Volume1Icon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";

export function PromptField() {
  return (
    <InputGroup className="border-border bg-card">
      <InputGroupAddon align="block-start" className="pb-0">
        <Label
          htmlFor="prompt"
          className="text-2xs text-muted-foreground"
        >
          Prompt
        </Label>
      </InputGroupAddon>
      <InputGroupTextarea
        id="prompt"
        name="prompt"
        placeholder="Describe your video, like “A woman walking through a neon-lit city”. Add elements using @"
        className="min-h-22 py-1"
      />
      <InputGroupAddon align="block-end" className="gap-1.5">
        <InputGroupButton variant="secondary" className="px-2 text-2xs font-semibold">
          <SparklesIcon className="text-primary" />
          Enhance on
        </InputGroupButton>
        <InputGroupButton
          variant="secondary"
          aria-label="Sound on"
          className="px-2 text-2xs font-semibold"
        >
          <Volume1Icon />
          On
        </InputGroupButton>
        <InputGroupButton variant="secondary" className="gap-0.5 px-2 text-2xs font-semibold">
          <AtSignIcon className="size-3" />
          Elements
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
