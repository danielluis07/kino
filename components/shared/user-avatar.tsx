import { Avatar } from "@/components/ui/avatar";
import { GradientArt } from "@/components/shared/gradient-art";
import { cn } from "@/lib/utils";

const avatarArt = "linear-gradient(135deg, #e4f57a, #a3d930)";

export function UserAvatar({ className }: { className?: string }) {
  return (
    <Avatar className={cn("after:hidden", className)}>
      <GradientArt art={avatarArt} className="rounded-full" />
    </Avatar>
  );
}
