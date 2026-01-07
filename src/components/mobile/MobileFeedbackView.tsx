"use client";

import { motion } from "framer-motion";
import { X, Clock, Trash2, MessageSquare } from "lucide-react";
import { useFeedbackStore } from "@/stores/feedbackStore";
import { formatTime } from "@/lib/formatters";
import { cn } from "@/lib/cn";

interface MobileFeedbackViewProps {
  onClose: () => void;
  onSeek: (timestamp: number) => void;
}

export function MobileFeedbackView({ onClose, onSeek }: MobileFeedbackViewProps) {
  const entries = useFeedbackStore((s) => s.entries);
  const deleteEntry = useFeedbackStore((s) => s.deleteEntry);

  const handleEntryTap = (timestamp: number) => {
    onSeek(timestamp);
    onClose(); // Close view after seeking
  };

  return (
    <motion.div
      initial={{ x: "-100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="fixed inset-0 bg-black/95 backdrop-blur-xl z-30"
    >
      {/* Header */}
      <header className="flex items-center justify-between p-4 pt-safe border-b border-white/10">
        <div className="pl-safe">
          <h2 className="text-lg font-semibold text-white">Feedback</h2>
          <p className="text-sm text-white/60">{entries.length} entries</p>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </header>

      {/* Feedback list */}
      <div className="overflow-y-auto h-[calc(100%-80px)] pb-safe">
        {entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full px-8 text-center">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
              <MessageSquare className="w-8 h-8 text-white/40" />
            </div>
            <h3 className="text-white font-medium mb-1">No feedback yet</h3>
            <p className="text-sm text-white/50">
              Tap the input at the bottom to add feedback at any point in the video
            </p>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {entries.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleEntryTap(entry.timestamp)}
                className={cn(
                  "bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-3",
                  "active:bg-white/10 transition-colors cursor-pointer"
                )}
              >
                <div className="flex gap-3">
                  {/* Screenshot */}
                  <img
                    src={entry.screenshot}
                    alt="Frame"
                    className="w-20 h-12 object-cover rounded-xl flex-shrink-0"
                  />

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="flex items-center gap-1 text-xs text-blue-400 bg-blue-500/20 px-2 py-0.5 rounded-full">
                        <Clock className="w-3 h-3" />
                        {formatTime(entry.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm text-white/90 line-clamp-2">
                      {entry.text}
                    </p>
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteEntry(entry.id);
                    }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white/40 hover:text-red-400 hover:bg-red-500/20 transition-colors flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
