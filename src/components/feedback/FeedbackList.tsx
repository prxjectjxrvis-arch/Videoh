"use client";

import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Trash2, MessageSquare } from "lucide-react";
import { useFeedbackStore } from "@/stores/feedbackStore";
import { formatTime } from "@/lib/formatters";

interface FeedbackListProps {
  onSeek: (timestamp: number) => void;
}

export function FeedbackList({ onSeek }: FeedbackListProps) {
  const entries = useFeedbackStore((s) => s.entries);
  const deleteEntry = useFeedbackStore((s) => s.deleteEntry);

  const sortedEntries = useMemo(() => {
    return [...entries].sort((a, b) => a.timestamp - b.timestamp);
  }, [entries]);

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-12 px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
          <MessageSquare className="w-8 h-8 text-white/40" />
        </div>
        <h3 className="text-sm font-medium text-white mb-1">
          No feedback yet
        </h3>
        <p className="text-xs text-white/50">
          Click the input below the video to add feedback at any point
        </p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-white">
            Feedback ({entries.length})
          </h3>
        </div>

        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {sortedEntries.map((entry, index) => (
              <motion.div
                key={entry.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
                className="group bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer"
                onClick={() => onSeek(entry.timestamp)}
              >
                <div className="flex gap-3">
                  {/* Screenshot */}
                  <img
                    src={entry.screenshot}
                    alt="Frame"
                    className="w-20 h-12 object-cover rounded-lg flex-shrink-0"
                  />

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="flex items-center gap-1 text-xs text-blue-400 bg-blue-500/20 px-1.5 py-0.5 rounded">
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
                    className="p-1.5 text-white/40 hover:text-red-400 hover:bg-red-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
