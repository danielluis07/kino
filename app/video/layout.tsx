import { VideoPanel } from "@/components/video/video-panel";
import { VideoSidebar } from "@/components/video/sidebar/video-sidebar";

export default function VideoLayout({ children }: LayoutProps<"/video">) {
  return (
    <div className="flex flex-1 flex-col gap-2.5 px-3.5 pb-3 lg:h-[calc(100dvh-var(--spacing-header))] lg:flex-none lg:flex-row">
      <VideoSidebar />
      <VideoPanel>{children}</VideoPanel>
    </div>
  );
}
