"use client";

import { motion } from "framer-motion";
import { MessageSquare, Download, X } from "lucide-react";
import { useFeedbackStore } from "@/stores/feedbackStore";
import { cn } from "@/lib/cn";

export type MobileView = "video" | "feedback" | "export";

interface MobileNavOverlayProps {
  currentView: MobileView;
  onViewChange: (view: MobileView) => void;
  onClose?: () => void;
}

export function MobileNavOverlay({
  currentView,
  onViewChange,
  onClose,
}: MobileNavOverlayProps) {
  const entries = useFeedbackStore((s) => s.entries);

  return (
    <div className="absolute top-4 left-4 flex gap-2 z-20 pt-safe pl-safe">
      {/* Close / New Video button */}
      {onClose && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          onClick={onClose}
          className={cn(
            "w-11 h-11 rounded-full flex items-center justify-center",
            "bg-black/40 backdrop-blur-xl border border-white/10",
            "active:scale-95 transition-transform"
          )}
        >
          <X className="w-5 h-5 text-white" />
        </motion.button>
      )}

      {/* Feedback list button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        onClick={() => onViewChange(currentView === "feedback" ? "video" : "feedback")}
        className={cn(
          "relative w-11 h-11 rounded-full flex items-center justify-center",
          "bg-black/40 backdrop-blur-xl border border-white/10",
          "active:scale-95 transition-transform",
          currentView === "feedback" && "bg-white/20"
        )}
      >
        <MessageSquare className="w-5 h-5 text-white" />

        {/* Badge */}
        {entries.length > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-[10px] font-bold text-white px-1">
              {entries.length > 99 ? "99+" : entries.length}
            </span>
          </span>
        )}
      </motion.button>

      {/* Export button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        onClick={() => onViewChange(currentView === "export" ? "video" : "export")}
        className={cn(
          "w-11 h-11 rounded-full flex items-center justify-center",
          "bg-black/40 backdrop-blur-xl border border-white/10",
          "active:scale-95 transition-transform",
          currentView === "export" && "bg-white/20"
        )}
      >
        <Download className="w-5 h-5 text-white" />
      </motion.button>
    </div>
  );
}
