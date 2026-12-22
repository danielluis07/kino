import { FolderIcon } from "lucide-react";
import { AccountMenu } from "@/components/layout/account-menu";
import { Logo } from "@/components/layout/logo";
import { MainNav } from "@/components/layout/main-nav";
import { SearchField } from "@/components/shared/search-field";
import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 flex flex-wrap items-center gap-x-4 gap-y-2 bg-background px-3.5 py-2 md:h-header md:py-0">
      <Logo />
      <MainNav />
      <div className="ml-auto flex items-center gap-2">
        <SearchField label="Search" className="hidden w-49 sm:flex">
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </SearchField>
        <Button variant="secondary" className="font-semibold">
          <FolderIcon
            data-icon="inline-start"
            className="fill-primary text-primary"
          />
          Assets
        </Button>
        <AccountMenu />
      </div>
    </header>
  );
}
