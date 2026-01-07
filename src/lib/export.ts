import type { FeedbackEntry } from "@/types/feedback";
import { formatTime } from "./formatters";

/**
 * Format feedback entries as text for clipboard
 */
export function formatFeedbackAsText(entries: FeedbackEntry[]): string {
  if (entries.length === 0) return "No feedback entries.";

  return entries
    .map((entry, index) => {
      const time = formatTime(entry.timestamp);
      return `[${time}] Feedback #${index + 1}:\n${entry.text}`;
    })
    .join("\n\n---\n\n");
}

/**
 * Export feedback entries as JSON file
 */
export function exportAsJSON(
  entries: FeedbackEntry[],
  filename: string = "feedback.json"
): void {
  const data = entries.map((entry) => ({
    id: entry.id,
    timestamp: entry.timestamp,
    timestampFormatted: formatTime(entry.timestamp),
    text: entry.text,
    screenshot: entry.screenshot,
    createdAt: entry.createdAt.toISOString(),
  }));

  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });

  downloadBlob(blob, filename);
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * Helper to download a blob as a file
 */
function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
