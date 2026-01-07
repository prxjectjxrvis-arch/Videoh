"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Copy,
  FileJson,
  ExternalLink,
  Check,
  ChevronDown,
} from "lucide-react";
import { useFeedbackStore } from "@/stores/feedbackStore";
import {
  formatFeedbackAsText,
  exportAsJSON,
  copyToClipboard,
} from "@/lib/export";
import { cn } from "@/lib/cn";

export function ExportMenu() {
  const entries = useFeedbackStore((s) => s.entries);
  const [isOpen, setIsOpen] = useState(false);
  const [copiedState, setCopiedState] = useState(false);

  const handleCopy = useCallback(async () => {
    const text = formatFeedbackAsText(entries);
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedState(true);
      setTimeout(() => setCopiedState(false), 2000);
    }
    setIsOpen(false);
  }, [entries]);

  const handleDownloadJSON = useCallback(() => {
    exportAsJSON(entries, `feedback-${Date.now()}.json`);
    setIsOpen(false);
  }, [entries]);

  const handleLinear = useCallback(() => {
    alert(
      "Linear integration coming soon! For now, copy the feedback and create an issue manually."
    );
    setIsOpen(false);
  }, []);

  const isDisabled = entries.length === 0;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isDisabled}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all",
          "border backdrop-blur-xl",
          isDisabled
            ? "bg-white/5 border-white/5 text-white/30 cursor-not-allowed"
            : "bg-white/10 border-white/10 text-white hover:bg-white/20"
        )}
      >
        <Download className="w-4 h-4" />
        Export
        <ChevronDown
          className={cn(
            "w-4 h-4 transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 mt-2 w-56 bg-black/90 backdrop-blur-xl rounded-xl border border-white/10 overflow-hidden z-50"
            >
              <div className="p-1">
                <button
                  onClick={handleCopy}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-white/80 hover:bg-white/10 rounded-lg transition-colors"
                >
                  {copiedState ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-white/40" />
                  )}
                  <span>{copiedState ? "Copied!" : "Copy to clipboard"}</span>
                </button>

                <button
                  onClick={handleDownloadJSON}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-white/80 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <FileJson className="w-4 h-4 text-white/40" />
                  <span>Download JSON</span>
                </button>

                <div className="my-1 border-t border-white/10" />

                <button
                  onClick={handleLinear}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-white/80 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-white/40" />
                  <span>Create Linear issue</span>
                  <span className="ml-auto text-xs text-white/40 bg-white/10 px-1.5 py-0.5 rounded">
                    Soon
                  </span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
