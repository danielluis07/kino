import type { ReactNode } from "react";
import { SearchIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

type SearchFieldProps = {
  label: string;
  className?: string;
  /** Trailing content, such as a keyboard shortcut. */
  children?: ReactNode;
};

export function SearchField({ label, className, children }: SearchFieldProps) {
  return (
    <InputGroup className={cn("border-border bg-card", className)}>
      <InputGroupAddon className="pl-3">
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput type="search" aria-label={label} placeholder={label} />
      {children && (
        <InputGroupAddon align="inline-end">{children}</InputGroupAddon>
      )}
    </InputGroup>
  );
}
