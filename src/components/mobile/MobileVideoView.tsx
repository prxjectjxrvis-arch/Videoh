"use client";

import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { MobileControlsOverlay } from "./MobileControlsOverlay";
import { MobileNavOverlay, type MobileView } from "./MobileNavOverlay";
import { MobileFeedbackView } from "./MobileFeedbackView";
import { MobileExportView } from "./MobileExportView";
import { FeedbackOverlay } from "@/components/feedback/FeedbackOverlay";
import { useScreenshot } from "@/hooks/useScreenshot";
import type { VideoFile } from "@/types/video";

interface MobileVideoViewProps {
  video: VideoFile;
  onClear: () => void;
}

export function MobileVideoView({ video, onClear }: MobileVideoViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentView, setCurrentView] = useState<MobileView>("video");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoDimensions, setVideoDimensions] = useState({ width: 0, height: 0 });
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const { capture } = useScreenshot();

  // Check if video is vertical
  const isVertical = videoDimensions.height > videoDimensions.width;

  // Track viewport size
  useEffect(() => {
    const updateViewport = () => {
      setViewportSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  // Video event handlers
  const handleLoadedMetadata = useCallback(() => {
    if (videoRef.current) {
      const { videoWidth, videoHeight, duration } = videoRef.current;
      setVideoDimensions({ width: videoWidth, height: videoHeight });
      setDuration(duration);
    }
  }, []);

  const handleTimeUpdate = useCallback(() => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  }, []);

  const handlePlay = useCallback(() => setIsPlaying(true), []);
  const handlePause = useCallback(() => setIsPlaying(false), []);

  const togglePlayPause = useCallback(() => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
  }, [isPlaying]);

  const handleSeek = useCallback((time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  const handleScreenshotCapture = useCallback(() => {
    if (!videoRef.current) {
      return { screenshot: null, timestamp: 0 };
    }

    // Pause video first
    videoRef.current.pause();

    // Capture screenshot
    const screenshot = capture(videoRef.current);
    const timestamp = videoRef.current.currentTime;

    return { screenshot, timestamp };
  }, [capture]);

  // Calculate video style for proper sizing
  const videoStyle = useMemo(() => {
    if (videoDimensions.width === 0 || viewportSize.width === 0) {
      return {};
    }

    const videoAspect = videoDimensions.width / videoDimensions.height;
    const viewportAspect = viewportSize.width / viewportSize.height;

    if (isVertical) {
      // Vertical video: fill the entire viewport, UI overlays on top
      if (videoAspect < viewportAspect) {
        // Video is narrower than viewport - fit to height
        return {
          width: "auto",
          height: "100%",
        };
      } else {
        // Video is wider than viewport - fit to width
        return {
          width: "100%",
          height: "auto",
        };
      }
    } else {
      // Landscape/square video: fit within viewport with space for controls
      const availableHeight = viewportSize.height - 140;

      if (videoAspect > viewportAspect) {
        // Wider than viewport - fit to width
        return {
          width: "100%",
          height: "auto",
          maxHeight: `${availableHeight}px`,
        };
      } else {
        // Taller than viewport - fit to available height
        return {
          width: "auto",
          height: `${availableHeight}px`,
          maxWidth: "100%",
        };
      }
    }
  }, [videoDimensions, viewportSize, isVertical]);

  // Tap to play/pause
  const handleVideoTap = useCallback(() => {
    togglePlayPause();
  }, [togglePlayPause]);

  return (
    <div className="fixed inset-0 bg-black h-screen-safe">
      {/* Video container - centered, no padding for vertical videos */}
      <div
        className={`absolute inset-0 flex items-center justify-center ${
          isVertical ? "" : "pb-[140px]"
        }`}
      >
        <video
          ref={videoRef}
          src={video.objectUrl}
          style={videoStyle}
          className="object-contain"
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          onPlay={handlePlay}
          onPause={handlePause}
          onClick={handleVideoTap}
          playsInline
          webkit-playsinline="true"
        />

        {/* Paused indicator - persistent play button */}
        <AnimatePresence>
          {!isPlaying && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
            >
              <div className="w-16 h-16 rounded-full bg-black/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                <Play className="w-8 h-8 text-white ml-1" fill="white" fillOpacity={0.9} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Feedback notification overlay */}
        <FeedbackOverlay currentTime={currentTime} onSeek={handleSeek} />
      </div>

      {/* Navigation icons (top-left) */}
      <MobileNavOverlay
        currentView={currentView}
        onViewChange={setCurrentView}
        onClose={onClear}
      />

      {/* Controls overlay (bottom) */}
      <MobileControlsOverlay
        videoRef={videoRef}
        currentTime={currentTime}
        duration={duration}
        isPlaying={isPlaying}
        onPlayPause={togglePlayPause}
        onSeek={handleSeek}
        onScreenshotCapture={handleScreenshotCapture}
      />

      {/* Slide-in views */}
      <AnimatePresence>
        {currentView === "feedback" && (
          <MobileFeedbackView
            onClose={() => setCurrentView("video")}
            onSeek={(timestamp) => {
              handleSeek(timestamp);
              setCurrentView("video");
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {currentView === "export" && (
          <MobileExportView onClose={() => setCurrentView("video")} />
        )}
      </AnimatePresence>
    </div>
  );
}
