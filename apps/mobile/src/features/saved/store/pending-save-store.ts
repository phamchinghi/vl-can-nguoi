import { create } from 'zustand';

interface PendingSaveState {
  jobId: string | null;
  set: (jobId: string) => void;
  clear: () => void;
}

// FN-13 A1: khách bấm Lưu thì nhớ tin lại, đăng nhập xong sẽ tự lưu.
export const usePendingSaveStore = create<PendingSaveState>((set) => ({
  jobId: null,
  set: (jobId) => set({ jobId }),
  clear: () => set({ jobId: null }),
}));
