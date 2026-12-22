import { FrameSlot } from "@/components/video/sidebar/frame-slot";
import { frameSlots } from "@/lib/data/video";

export function FrameSlots() {
  return (
    <div className="flex gap-1.5 rounded-2xl border bg-card p-1.5">
      {frameSlots.map((label) => (
        <FrameSlot key={label} label={label} />
      ))}
    </div>
  );
}
