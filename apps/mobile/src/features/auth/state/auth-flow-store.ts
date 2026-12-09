import { create } from 'zustand';
import type { UserRole } from '@can-nguoi/shared';

// Trạng thái tạm qua các bước đăng nhập/đăng ký. Thoát giữa chừng thì mất (A8).
interface AuthFlowState {
  phone: string;
  registrationToken: string;
  role: UserRole | null;
  returnTo: string | null;
  lockReason: string;
  setPhone: (phone: string) => void;
  setRegistrationToken: (token: string) => void;
  setRole: (role: UserRole) => void;
  setReturnTo: (returnTo: string | null) => void;
  setLockReason: (reason: string) => void;
  reset: () => void;
}

const INITIAL = {
  phone: '',
  registrationToken: '',
  role: null,
  returnTo: null,
  lockReason: '',
} as const;

export const useAuthFlowStore = create<AuthFlowState>((set) => ({
  ...INITIAL,
  setPhone: (phone) => set({ phone }),
  setRegistrationToken: (registrationToken) => set({ registrationToken }),
  setRole: (role) => set({ role }),
  setReturnTo: (returnTo) => set({ returnTo }),
  setLockReason: (lockReason) => set({ lockReason }),
  reset: () => set({ ...INITIAL }),
}));
