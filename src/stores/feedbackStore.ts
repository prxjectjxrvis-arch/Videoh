import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import type { FeedbackEntry, FeedbackStore } from "@/types/feedback";

export const useFeedbackStore = create<FeedbackStore>((set, get) => ({
  entries: [],
  activeEntryId: null,
  isInputActive: false,

  addEntry: (entry) =>
    set((state) => ({
      entries: [
        ...state.entries,
        {
          ...entry,
          id: uuidv4(),
          createdAt: new Date(),
        },
      ].sort((a, b) => a.timestamp - b.timestamp),
    })),

  updateEntry: (id, updates) =>
    set((state) => ({
      entries: state.entries.map((entry) =>
        entry.id === id ? { ...entry, ...updates } : entry
      ),
    })),

  deleteEntry: (id) =>
    set((state) => ({
      entries: state.entries.filter((entry) => entry.id !== id),
      activeEntryId:
        state.activeEntryId === id ? null : state.activeEntryId,
    })),

  setActiveEntry: (id) => set({ activeEntryId: id }),

  setInputActive: (active) => set({ isInputActive: active }),

  clearAll: () => set({ entries: [], activeEntryId: null }),

  getEntriesInTimeRange: (start, end) => {
    return get().entries.filter(
      (entry) => entry.timestamp >= start && entry.timestamp <= end
    );
  },
}));
