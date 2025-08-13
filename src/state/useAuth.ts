import { create } from 'zustand';

type AuthState = {
  isLoggedIn: boolean;
  stars: number;          // 0..∞
  login: () => void;
  logout: () => void;
  addStar: (n?: number) => void;
};

export const useAuth = create<AuthState>((set) => ({
  isLoggedIn: false,
  stars: 0,
  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false, stars: 0 }),
  addStar: (n = 1) => set((s) => ({ stars: s.stars + n })),
}));
