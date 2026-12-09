import { create } from 'zustand';
import type { SessionUser } from '@can-nguoi/shared';

interface SessionState {
  user: SessionUser | null;
  setUser: (user: SessionUser | null) => void;
}

// Chưa đăng nhập thì user = null; người xem tự do được coi như người tìm việc.
export const useSessionStore = create<SessionState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
