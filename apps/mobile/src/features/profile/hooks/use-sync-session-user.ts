import { useCallback } from 'react';
import type { SessionUser } from '@can-nguoi/shared';
import { useServices } from '@/providers/services-provider';
import { useSessionStore } from '@/store/session-store';

// Giữ phiên đã lưu và trạng thái đăng nhập khớp với hồ sơ vừa đổi (tên, khu vực, vai trò).
export function useSyncSessionUser(): (user: SessionUser) => Promise<void> {
  const { sessionStorage } = useServices();
  const setUser = useSessionStore((state) => state.setUser);
  return useCallback(
    async (user: SessionUser) => {
      const stored = await sessionStorage.load();
      if (stored) await sessionStorage.save({ ...stored, user });
      setUser(user);
    },
    [sessionStorage, setUser],
  );
}
