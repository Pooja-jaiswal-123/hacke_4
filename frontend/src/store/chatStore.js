import { create } from "zustand";

export const useChatStore = create((set, get) => ({
  messages: [],
  loading: false,

  addMessage: (msg) =>
    set((s) => ({ messages: [...s.messages, msg] })),

  setLoading: (v) => set({ loading: v }),

  clearChat: () => set({ messages: [] }),

  getHistory: () =>
    get().messages.map((m) => ({
      role: m.role,
      content: m.question || m.answer || "",
    })),
}));
