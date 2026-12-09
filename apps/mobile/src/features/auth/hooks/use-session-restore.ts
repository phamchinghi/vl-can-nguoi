import { useEffect, useState } from 'react';
import { useServices } from '@/providers/services-provider';
import type { SessionStorage } from '@/lib/storage/session-storage';
import { useSessionStore } from '@/store/session-store';

async function restoreSession(
  storage: SessionStorage,
  onUser: ReturnType<typeof useSessionStore.getState>['setUser'],
  onDone: (isDone: boolean) => void,
): Promise<void> {
  try {
    const stored = await storage.load();
    onUser(stored?.user ?? null);
  } finally {
    onDone(true);
  }
}

// Khôi phục phiên đã lưu khi mở app; trả true khi đã kiểm tra xong.
export function useSessionRestore(): boolean {
  const { sessionStorage } = useServices();
  const setUser = useSessionStore((state) => state.setUser);
  const [isRestored, setIsRestored] = useState(false);
  useEffect(() => {
    restoreSession(sessionStorage, setUser, setIsRestored);
  }, [sessionStorage, setUser]);
  return isRestored;
}
