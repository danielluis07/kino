import Link from "next/link";
import { NewBadge } from "@/components/shared/new-badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Tool } from "@/lib/data/explore";
import { cn } from "@/lib/utils";

export function ToolCard({ tool }: { tool: Tool }) {
  const { title, description, icon: Icon, href, isNew } = tool;

  return (
    <Card
      className={cn(
        "relative [--card-spacing:--spacing(3.5)] dark:ring-border",
        isNew && "dark:ring-primary/40",
        href &&
          "transition-colors focus-within:ring-2 focus-within:ring-ring hover:bg-accent",
      )}
    >
      <CardHeader className="gap-0.5">
        <Icon
          aria-hidden
          className={cn("mb-5 size-5", isNew && "text-primary")}
        />
        <CardTitle className="font-sans text-sm font-semibold">
          {href ? (
            <Link href={href} className="outline-none after:absolute after:inset-0">
              {title}
            </Link>
          ) : (
            title
          )}
        </CardTitle>
        <CardDescription className="text-xs">{description}</CardDescription>
        {isNew && (
          <CardAction>
            <NewBadge />
          </CardAction>
        )}
      </CardHeader>
    </Card>
  );
}
