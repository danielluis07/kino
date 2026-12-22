import { Card, CardContent } from "@/components/ui/card";
import {
  getGenerationDetails,
  type CompletedGeneration,
} from "@/lib/data/generations";

export function DetailList({ generation }: { generation: CompletedGeneration }) {
  return (
    <Card className="shrink-0 py-0 [--card-spacing:--spacing(3)] dark:ring-border">
      <CardContent>
        <dl className="divide-y text-xs">
          {getGenerationDetails(generation).map(({ label, value }) => (
            <div key={label} className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
