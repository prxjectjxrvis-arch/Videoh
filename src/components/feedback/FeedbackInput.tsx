"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Send, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/formatters";

interface FeedbackInputProps {
  onFocus: () => { screenshot: string | null; timestamp: number };
  onSubmit: (text: string, screenshot: string, timestamp: number) => void;
  onCancel: () => void;
  isActive: boolean;
}

export function FeedbackInput({
  onFocus,
  onSubmit,
  onCancel,
  isActive,
}: FeedbackInputProps) {
  const [text, setText] = useState("");
  const [pendingData, setPendingData] = useState<{
    screenshot: string;
    timestamp: number;
  } | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleFocus = useCallback(() => {
    const { screenshot, timestamp } = onFocus();
    if (screenshot) {
      setPendingData({ screenshot, timestamp });
    }
  }, [onFocus]);

  const handleSubmit = useCallback(() => {
    if (!text.trim() || !pendingData) return;

    onSubmit(text.trim(), pendingData.screenshot, pendingData.timestamp);
    setText("");
    setPendingData(null);
  }, [text, pendingData, onSubmit]);

  const handleCancel = useCallback(() => {
    setText("");
    setPendingData(null);
    onCancel();
  }, [onCancel]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
      if (e.key === "Escape") {
        handleCancel();
      }
    },
    [handleSubmit, handleCancel]
  );

  useEffect(() => {
    if (isActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isActive]);

  return (
    <div className="w-full">
      <AnimatePresence>
        {isActive && pendingData && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mb-2 flex items-center gap-3 px-2"
          >
            <img
              src={pendingData.screenshot}
              alt="Screenshot"
              className="w-24 h-auto rounded-lg border border-white/20"
            />
            <div className="flex-1">
              <p className="text-xs text-white/50">Screenshot captured at</p>
              <p className="text-sm font-medium text-white">
                {formatTime(pendingData.timestamp)}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={cn(
          "relative flex items-end gap-2 p-2 rounded-2xl transition-all duration-300",
          "border backdrop-blur-xl",
          isActive
            ? "bg-white/10 border-white/30"
            : "bg-white/5 border-white/10 hover:bg-white/[0.07] hover:border-white/20"
        )}
      >
        <textarea
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          placeholder="Click to add feedback at current timestamp..."
          rows={isActive ? 2 : 1}
          className={cn(
            "flex-1 bg-transparent border-none resize-none text-sm px-2 py-1.5",
            "focus:outline-none text-white placeholder:text-white/40"
          )}
        />

        <div className="flex items-center gap-1">
          {isActive && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handleCancel}
              className="p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </motion.button>
          )}

          <button
            onClick={handleSubmit}
            disabled={!text.trim() || !pendingData}
            className={cn(
              "p-2 rounded-lg transition-all duration-200",
              text.trim() && pendingData
                ? "bg-blue-500 text-white hover:bg-blue-600"
                : "bg-white/10 text-white/30 cursor-not-allowed"
            )}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
