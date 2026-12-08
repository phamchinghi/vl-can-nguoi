import { create } from 'zustand';
import type { UserRole } from '@can-nguoi/shared';

interface SessionState {
  role: UserRole | null;
  setRole: (role: UserRole | null) => void;
}

// Chưa đăng nhập thì role = null; người xem tự do được coi như người tìm việc.
export const useSessionStore = create<SessionState>((set) => ({
  role: null,
  setRole: (role) => set({ role }),
}));
