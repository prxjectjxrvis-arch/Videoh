"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useFeedbackStore } from "@/stores/feedbackStore";
import { FeedbackCard } from "./FeedbackCard";

interface FeedbackOverlayProps {
  currentTime: number;
  onSeek: (timestamp: number) => void;
  displayWindow?: number; // seconds before and after timestamp
}

export function FeedbackOverlay({
  currentTime,
  onSeek,
  displayWindow = 3,
}: FeedbackOverlayProps) {
  const entries = useFeedbackStore((s) => s.entries);
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());

  const visibleEntries = useMemo(() => {
    return entries.filter((entry) => {
      if (dismissedIds.has(entry.id)) return false;
      const timeDiff = Math.abs(currentTime - entry.timestamp);
      return timeDiff <= displayWindow;
    });
  }, [entries, currentTime, displayWindow, dismissedIds]);

  const handleDismiss = (id: string) => {
    setDismissedIds((prev) => new Set([...prev, id]));
    // Reset dismissed state after 10 seconds so it can appear again
    setTimeout(() => {
      setDismissedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 10000);
  };

  if (visibleEntries.length === 0) return null;

  return (
    <div className="absolute top-4 right-4 w-72 space-y-2 z-30 pointer-events-auto">
      <AnimatePresence mode="popLayout">
        {visibleEntries.slice(0, 3).map((entry) => (
          <FeedbackCard
            key={entry.id}
            entry={entry}
            onSeek={onSeek}
            onDismiss={() => handleDismiss(entry.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
