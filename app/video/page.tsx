import type { Metadata } from "next";
import { HistoryControls } from "@/components/video/history/history-controls";
import { HistoryList } from "@/components/video/history/history-list";
import { VideoToolbar } from "@/components/video/video-toolbar";

export const metadata: Metadata = { title: "Video" };

export default function VideoHistoryPage() {
  return (
    <>
      <VideoToolbar>
        <HistoryControls />
      </VideoToolbar>
      <HistoryList />
    </>
  );
}
