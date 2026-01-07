"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Send,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/formatters";
import { useFeedbackStore } from "@/stores/feedbackStore";

interface MobileControlsOverlayProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  onPlayPause: () => void;
  onSeek: (time: number) => void;
  onScreenshotCapture: () => { screenshot: string | null; timestamp: number };
}

export function MobileControlsOverlay({
  videoRef,
  currentTime,
  duration,
  isPlaying,
  onPlayPause,
  onSeek,
  onScreenshotCapture,
}: MobileControlsOverlayProps) {
  const [showControls, setShowControls] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [text, setText] = useState("");
  const [pendingData, setPendingData] = useState<{
    screenshot: string;
    timestamp: number;
  } | null>(null);
  const [isInputActive, setIsInputActive] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const entries = useFeedbackStore((s) => s.entries);
  const addEntry = useFeedbackStore((s) => s.addEntry);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleInputFocus = useCallback(() => {
    const { screenshot, timestamp } = onScreenshotCapture();
    if (screenshot) {
      setPendingData({ screenshot, timestamp });
      setIsInputActive(true);
    }
  }, [onScreenshotCapture]);

  const handleSubmit = useCallback(() => {
    if (!text.trim() || !pendingData) return;

    addEntry({
      text: text.trim(),
      screenshot: pendingData.screenshot,
      timestamp: pendingData.timestamp,
    });

    setText("");
    setPendingData(null);
    setIsInputActive(false);
    inputRef.current?.blur();
  }, [text, pendingData, addEntry]);

  const handleCancel = useCallback(() => {
    setText("");
    setPendingData(null);
    setIsInputActive(false);
    inputRef.current?.blur();
  }, []);

  const handleProgressClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
      if (!progressRef.current) return;
      const rect = progressRef.current.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      onSeek(percent * duration);
    },
    [duration, onSeek]
  );

  const toggleMute = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  }, [isMuted, videoRef]);

  return (
    <div className="absolute bottom-0 inset-x-0 pointer-events-auto z-10">
      {/* Toggle button - TikTok style position */}
      <button
        onClick={() => setShowControls(!showControls)}
        className={cn(
          "absolute right-4 w-11 h-11 rounded-full flex items-center justify-center",
          "bg-black/40 backdrop-blur-xl border border-white/10",
          "transition-all duration-200 active:scale-95",
          showControls ? "-top-16" : "-top-14"
        )}
      >
        {showControls ? (
          <ChevronDown className="w-5 h-5 text-white" />
        ) : (
          <ChevronUp className="w-5 h-5 text-white" />
        )}
      </button>

      {/* Playback controls - toggleable */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mb-2"
          >
            <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-4">
              {/* Progress bar */}
              <div
                ref={progressRef}
                onClick={handleProgressClick}
                onTouchStart={handleProgressClick}
                className="relative h-1.5 bg-white/20 rounded-full cursor-pointer mb-4"
              >
                {/* Feedback markers */}
                {entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-400 rounded-full -translate-x-1/2"
                    style={{ left: `${(entry.timestamp / duration) * 100}%` }}
                  />
                ))}

                {/* Progress fill */}
                <div
                  className="absolute inset-y-0 left-0 bg-white rounded-full"
                  style={{ width: `${progress}%` }}
                />

                {/* Handle */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg -translate-x-1/2"
                  style={{ left: `${progress}%` }}
                />
              </div>

              {/* Control buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={onPlayPause}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20"
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5 text-white" />
                    ) : (
                      <Play className="w-5 h-5 text-white ml-0.5" />
                    )}
                  </button>

                  <span className="text-white/90 text-sm font-medium">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <button
                  onClick={toggleMute}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20"
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5 text-white" />
                  ) : (
                    <Volume2 className="w-5 h-5 text-white" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screenshot preview when active */}
      <AnimatePresence>
        {isInputActive && pendingData && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mx-4 mb-2"
          >
            <div className="bg-black/40 backdrop-blur-xl rounded-xl p-2 flex items-center gap-3 border border-white/10">
              <img
                src={pendingData.screenshot}
                alt="Screenshot"
                className="w-16 h-10 object-cover rounded-lg"
              />
              <div className="flex-1">
                <p className="text-xs text-white/60">Captured at</p>
                <p className="text-sm font-medium text-white">
                  {formatTime(pendingData.timestamp)}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input row - ALWAYS visible, more translucent when inactive */}
      <div
        className={cn(
          "border-t px-4 py-3 pb-safe transition-all duration-300",
          isInputActive
            ? "bg-black/60 backdrop-blur-xl border-white/20"
            : "bg-black/20 backdrop-blur-md border-white/5"
        )}
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={handleInputFocus}
            placeholder="Add feedback at current time..."
            rows={isInputActive ? 2 : 1}
            className={cn(
              "flex-1 backdrop-blur rounded-xl",
              "px-4 py-2.5 text-white text-sm resize-none",
              "focus:outline-none transition-all duration-300",
              isInputActive
                ? "bg-white/15 border border-white/30 placeholder:text-white/50"
                : "bg-white/5 border border-white/10 placeholder:text-white/30"
            )}
          />

          <div className="flex items-center gap-1">
            {isInputActive && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={handleCancel}
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center active:bg-white/20"
              >
                <X className="w-5 h-5 text-white/70" />
              </motion.button>
            )}

            <button
              onClick={handleSubmit}
              disabled={!text.trim() || !pendingData}
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                text.trim() && pendingData
                  ? "bg-blue-500 active:bg-blue-600"
                  : "bg-white/10 opacity-50"
              )}
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
