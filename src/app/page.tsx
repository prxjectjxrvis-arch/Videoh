"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { X } from "lucide-react";
import { VideoPlayer, type VideoPlayerHandle } from "@/components/video/VideoPlayer";
import { FeedbackInput } from "@/components/feedback/FeedbackInput";
import { FeedbackOverlay } from "@/components/feedback/FeedbackOverlay";
import { FeedbackList } from "@/components/feedback/FeedbackList";
import { ExportMenu } from "@/components/export/ExportMenu";
import { MobileVideoView } from "@/components/mobile/MobileVideoView";
import { MobileUploadView } from "@/components/mobile/MobileUploadView";
import { DesktopUploadView } from "@/components/desktop/DesktopUploadView";
import { useScreenshot } from "@/hooks/useScreenshot";
import { useFeedbackStore } from "@/stores/feedbackStore";
import type { VideoFile } from "@/types/video";

export default function Home() {
  const [video, setVideo] = useState<VideoFile | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isInputActive, setIsInputActive] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const videoPlayerRef = useRef<VideoPlayerHandle>(null);
  const { capture } = useScreenshot();

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const entries = useFeedbackStore((s) => s.entries);
  const addEntry = useFeedbackStore((s) => s.addEntry);
  const clearAll = useFeedbackStore((s) => s.clearAll);

  const handleVideoSelect = useCallback((videoFile: VideoFile) => {
    setVideo(videoFile);
    clearAll(); // Clear previous feedback when new video is loaded
  }, [clearAll]);

  const handleInputFocus = useCallback(() => {
    if (!videoPlayerRef.current) {
      return { screenshot: null, timestamp: 0 };
    }

    // Capture screenshot BEFORE pausing
    const videoElement = videoPlayerRef.current.getVideoElement();
    const screenshot = capture(videoElement);
    const timestamp = videoPlayerRef.current.getCurrentTime();

    // Pause the video
    videoPlayerRef.current.pause();
    setIsInputActive(true);

    return { screenshot, timestamp };
  }, [capture]);

  const handleFeedbackSubmit = useCallback(
    (text: string, screenshot: string, timestamp: number) => {
      addEntry({ text, screenshot, timestamp });
      setIsInputActive(false);
    },
    [addEntry]
  );

  const handleFeedbackCancel = useCallback(() => {
    setIsInputActive(false);
  }, []);

  const handleSeek = useCallback((timestamp: number) => {
    videoPlayerRef.current?.seekTo(timestamp);
  }, []);

  const handleTimeUpdate = useCallback((time: number) => {
    setCurrentTime(time);
  }, []);

  const handleClearVideo = useCallback(() => {
    if (video) {
      URL.revokeObjectURL(video.objectUrl);
    }
    setVideo(null);
    clearAll();
  }, [video, clearAll]);

  // Cleanup object URL on unmount
  useEffect(() => {
    return () => {
      if (video) {
        URL.revokeObjectURL(video.objectUrl);
      }
    };
  }, [video]);

  // Loading state while detecting viewport
  if (isMobile === null) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white/80 rounded-full animate-spin" />
      </div>
    );
  }

  // Mobile views
  if (isMobile) {
    if (video) {
      return <MobileVideoView video={video} onClear={handleClearVideo} />;
    }
    return <MobileUploadView onVideoSelect={handleVideoSelect} />;
  }

  // Desktop: no video loaded - show upload view
  if (!video) {
    return <DesktopUploadView onVideoSelect={handleVideoSelect} />;
  }

  // Desktop: video loaded - immersive dark layout
  return (
    <div className="fixed inset-0 bg-black flex">
      {/* Floating nav - top left */}
      <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
        <button
          onClick={handleClearVideo}
          className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <X className="w-5 h-5 text-white" />
        </button>
        <ExportMenu />
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col p-4 pr-0">
        {/* Video container */}
        <div className="flex-1 relative flex items-center justify-center">
          <div className="relative w-full max-w-4xl">
            <VideoPlayer
              ref={videoPlayerRef}
              src={video.objectUrl}
              onTimeUpdate={handleTimeUpdate}
            />

            {/* Feedback overlay */}
            <FeedbackOverlay
              currentTime={currentTime}
              onSeek={handleSeek}
            />
          </div>
        </div>

        {/* Feedback input */}
        <div className="max-w-4xl mx-auto w-full py-4">
          <FeedbackInput
            onFocus={handleInputFocus}
            onSubmit={handleFeedbackSubmit}
            onCancel={handleFeedbackCancel}
            isActive={isInputActive}
          />

          {/* Video info */}
          <div className="flex items-center gap-3 text-sm text-white/50 mt-3 px-1">
            <span className="font-medium text-white/70">{video.name}</span>
            <span className="text-white/20">|</span>
            <span>{entries.length} feedback entries</span>
          </div>
        </div>
      </div>

      {/* Feedback sidebar */}
      <div className="w-80 bg-white/5 backdrop-blur-xl border-l border-white/10 h-full overflow-hidden">
        <FeedbackList onSeek={handleSeek} />
      </div>
    </div>
  );
}
