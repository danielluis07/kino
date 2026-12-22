import { CopyIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DialogDescription } from "@/components/ui/dialog";

export function PromptCard({ prompt }: { prompt: string }) {
  return (
    <Card className="shrink-0 gap-1 [--card-spacing:--spacing(3)] dark:ring-border">
      <CardHeader className="items-center">
        <CardTitle className="font-sans text-2xs font-semibold tracking-wide text-muted-foreground uppercase">
          Prompt
        </CardTitle>
        <CardAction className="row-span-1 self-center">
          <Button variant="ghost" size="xs" className="-mr-2">
            <CopyIcon data-icon="inline-start" />
            Copy
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <DialogDescription className="text-xs leading-relaxed text-foreground">
          {prompt}
        </DialogDescription>
      </CardContent>
    </Card>
  );
}
