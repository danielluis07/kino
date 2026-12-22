import type { Metadata } from "next";
import "./globals.css";
import { AppHeader } from "@/components/layout/app-header";
import { geistMono, inter, spaceGrotesk } from "@/fonts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { default: "Kino", template: "%s · Kino" },
  description: "Open-source studio for AI video, image and audio generation",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "dark h-full font-sans antialiased",
        inter.variable,
        spaceGrotesk.variable,
        geistMono.variable,
      )}
    >
      <body className="flex min-h-full flex-col">
        <AppHeader />
        {children}
      </body>
    </html>
  );
}
