export interface FeedbackEntry {
  id: string;
  timestamp: number; // Video time in seconds
  text: string;
  screenshot: string; // Base64 data URL
  createdAt: Date;
}

export interface FeedbackState {
  entries: FeedbackEntry[];
  activeEntryId: string | null;
  isInputActive: boolean;
}

export interface FeedbackStore extends FeedbackState {
  addEntry: (entry: Omit<FeedbackEntry, "id" | "createdAt">) => void;
  updateEntry: (id: string, updates: Partial<FeedbackEntry>) => void;
  deleteEntry: (id: string) => void;
  setActiveEntry: (id: string | null) => void;
  setInputActive: (active: boolean) => void;
  clearAll: () => void;
  getEntriesInTimeRange: (start: number, end: number) => FeedbackEntry[];
}
