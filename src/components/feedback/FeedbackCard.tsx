"use client";

import { motion } from "framer-motion";
import { Clock, X } from "lucide-react";
import { formatTime } from "@/lib/formatters";
import type { FeedbackEntry } from "@/types/feedback";

interface FeedbackCardProps {
  entry: FeedbackEntry;
  onSeek?: (timestamp: number) => void;
  onDismiss?: () => void;
  compact?: boolean;
}

export function FeedbackCard({
  entry,
  onSeek,
  onDismiss,
  compact = false,
}: FeedbackCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl shadow-lg overflow-hidden"
    >
      <div className="flex gap-3 p-3">
        {/* Screenshot thumbnail */}
        {!compact && (
          <button
            onClick={() => onSeek?.(entry.timestamp)}
            className="flex-shrink-0"
          >
            <img
              src={entry.screenshot}
              alt="Frame"
              className="w-16 h-10 object-cover rounded-lg border border-white/20 hover:border-white/40 transition-colors"
            />
          </button>
        )}

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={() => onSeek?.(entry.timestamp)}
              className="flex items-center gap-1 text-xs text-white/80 hover:text-white bg-white/10 px-2 py-0.5 rounded-full transition-colors"
            >
              <Clock className="w-3 h-3" />
              {formatTime(entry.timestamp)}
            </button>
          </div>

          <p className="text-sm text-white line-clamp-2">{entry.text}</p>
        </div>

        {/* Dismiss button */}
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="flex-shrink-0 p-1 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
