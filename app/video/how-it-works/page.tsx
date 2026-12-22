import type { Metadata } from "next";
import { HowItWorks } from "@/components/video/how-it-works/how-it-works";
import { VideoToolbar } from "@/components/video/video-toolbar";

export const metadata: Metadata = { title: "How it works" };

export default function HowItWorksPage() {
  return (
    <>
      <VideoToolbar />
      <HowItWorks />
    </>
  );
}
