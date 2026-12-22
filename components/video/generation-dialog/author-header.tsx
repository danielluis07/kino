import { XIcon } from "lucide-react";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogTitle } from "@/components/ui/dialog";

export function AuthorHeader({ author }: { author: string }) {
  return (
    <div className="flex items-center gap-2">
      <UserAvatar />
      <div className="flex min-w-0 flex-1 flex-col">
        <DialogTitle className="truncate font-sans text-sm leading-tight font-semibold">
          <span className="sr-only">Video by </span>
          {author}
        </DialogTitle>
        <p className="text-2xs text-muted-foreground">Author</p>
      </div>
      <DialogClose
        render={<Button variant="ghost" size="icon-sm" aria-label="Close" />}
      >
        <XIcon />
      </DialogClose>
    </div>
  );
}
