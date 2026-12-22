import { UserAvatar } from "@/components/shared/user-avatar";
import { Button } from "@/components/ui/button";

export function AccountMenu() {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Account"
      className="rounded-full border-2 border-primary/60 p-0.5"
    >
      <UserAvatar className="size-full" />
    </Button>
  );
}
