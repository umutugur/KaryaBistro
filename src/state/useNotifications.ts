import { create } from 'zustand';

type NotiState = {
  unread: number;
  setUnread: (n: number) => void;
  inc: (n?: number) => void;
  clear: () => void;
};

export const useNotifications = create<NotiState>((set) => ({
  unread: 3, // demo başlangıç
  setUnread: (n) => set({ unread: n }),
  inc: (n = 1) => set((s) => ({ unread: s.unread + n })),
  clear: () => set({ unread: 0 }),
}));
