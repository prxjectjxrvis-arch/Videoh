"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { X, Copy, FileJson, ExternalLink, Check } from "lucide-react";
import { useFeedbackStore } from "@/stores/feedbackStore";
import { formatFeedbackAsText, exportAsJSON, copyToClipboard } from "@/lib/export";
import { cn } from "@/lib/cn";

interface MobileExportViewProps {
  onClose: () => void;
}

export function MobileExportView({ onClose }: MobileExportViewProps) {
  const entries = useFeedbackStore((s) => s.entries);
  const [copiedState, setCopiedState] = useState(false);

  const handleCopy = useCallback(async () => {
    const text = formatFeedbackAsText(entries);
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedState(true);
      setTimeout(() => {
        setCopiedState(false);
        onClose();
      }, 1500);
    }
  }, [entries, onClose]);

  const handleDownloadJSON = useCallback(() => {
    exportAsJSON(entries, `feedback-${Date.now()}.json`);
    onClose();
  }, [entries, onClose]);

  const handleLinear = useCallback(() => {
    alert("Linear integration coming soon!");
  }, []);

  const isDisabled = entries.length === 0;

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="fixed inset-0 bg-black/95 backdrop-blur-xl z-30"
    >
      {/* Header */}
      <header className="flex items-center justify-between p-4 pt-safe border-b border-white/10">
        <div className="pl-safe">
          <h2 className="text-lg font-semibold text-white">Export</h2>
          <p className="text-sm text-white/60">
            {entries.length} {entries.length === 1 ? "entry" : "entries"} to export
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </header>

      {/* Export options */}
      <div className="p-4 space-y-3">
        {/* Copy to clipboard */}
        <button
          onClick={handleCopy}
          disabled={isDisabled}
          className={cn(
            "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all",
            "active:scale-[0.98]",
            isDisabled
              ? "bg-white/5 border-white/5 opacity-50"
              : "bg-white/5 border-white/10 active:bg-white/10"
          )}
        >
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
            {copiedState ? (
              <Check className="w-6 h-6 text-green-400" />
            ) : (
              <Copy className="w-6 h-6 text-blue-400" />
            )}
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-white font-medium">
              {copiedState ? "Copied!" : "Copy to clipboard"}
            </h3>
            <p className="text-sm text-white/50">
              Copy formatted text with timestamps
            </p>
          </div>
        </button>

        {/* Download JSON */}
        <button
          onClick={handleDownloadJSON}
          disabled={isDisabled}
          className={cn(
            "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all",
            "active:scale-[0.98]",
            isDisabled
              ? "bg-white/5 border-white/5 opacity-50"
              : "bg-white/5 border-white/10 active:bg-white/10"
          )}
        >
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
            <FileJson className="w-6 h-6 text-purple-400" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-white font-medium">Download JSON</h3>
            <p className="text-sm text-white/50">
              Export as JSON with screenshots
            </p>
          </div>
        </button>

        {/* Linear integration */}
        <button
          onClick={handleLinear}
          disabled={isDisabled}
          className={cn(
            "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all",
            "active:scale-[0.98]",
            isDisabled
              ? "bg-white/5 border-white/5 opacity-50"
              : "bg-white/5 border-white/10 active:bg-white/10"
          )}
        >
          <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
            <ExternalLink className="w-6 h-6 text-orange-400" />
          </div>
          <div className="flex-1 text-left">
            <div className="flex items-center gap-2">
              <h3 className="text-white font-medium">Create Linear issue</h3>
              <span className="text-[10px] text-white/40 bg-white/10 px-1.5 py-0.5 rounded">
                SOON
              </span>
            </div>
            <p className="text-sm text-white/50">
              Create an issue with all feedback
            </p>
          </div>
        </button>
      </div>

      {/* Empty state hint */}
      {isDisabled && (
        <div className="px-4 py-8 text-center">
          <p className="text-white/40 text-sm">
            Add feedback to your video first, then export it here.
          </p>
        </div>
      )}
    </motion.div>
  );
}
