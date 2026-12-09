import { useCallback } from 'react';
import { useServices } from '@/providers/services-provider';
import { useSessionStore } from '@/store/session-store';
import { useLockedRedirect } from './use-locked-redirect';

export interface SessionExpiry {
  // Phiên không còn hợp lệ: xóa phiên đã lưu, quay về trạng thái khách.
  endSession: () => Promise<void>;
  // FN-01 A6: máy chủ báo tài khoản bị khóa giữa chừng thì đăng xuất và sang màn khóa.
  onAccountLocked: (message: string) => Promise<void>;
}

export function useSessionExpiry(): SessionExpiry {
  const { sessionStorage } = useServices();
  const setUser = useSessionStore((state) => state.setUser);
  const redirectToLocked = useLockedRedirect();
  const endSession = useCallback(async () => {
    await sessionStorage.clear();
    setUser(null);
  }, [sessionStorage, setUser]);
  const onAccountLocked = useCallback(
    async (message: string) => {
      await endSession();
      redirectToLocked(message);
    },
    [endSession, redirectToLocked],
  );
  return { endSession, onAccountLocked };
}
