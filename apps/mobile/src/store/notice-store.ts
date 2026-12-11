import { create } from 'zustand';

interface NoticeState {
  notice: string | null;
  show: (text: string) => void;
  clear: () => void;
}

// Thông báo ngắn sau một thao tác, hiện ở màn kế tiếp (ví dụ: sửa tin xong quay về Tin của tôi).
export const useNoticeStore = create<NoticeState>((set) => ({
  notice: null,
  show: (text) => set({ notice: text }),
  clear: () => set({ notice: null }),
}));
