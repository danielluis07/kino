import { ToolCard } from "@/components/explore/tool-card";
import { tools } from "@/lib/data/explore";

export function ToolGrid() {
  return (
    <section
      aria-label="Tools"
      className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {tools.map((tool) => (
        <ToolCard key={tool.title} tool={tool} />
      ))}
    </section>
  );
}
