import { FeatureCard } from "@/components/explore/feature-card";
import { features } from "@/lib/data/explore";

export function FeatureGrid() {
  return (
    <section
      aria-label="What's new"
      className="grid gap-x-3.5 gap-y-6 md:grid-cols-3"
    >
      {features.map((feature) => (
        <FeatureCard key={feature.title} feature={feature} />
      ))}
    </section>
  );
}
