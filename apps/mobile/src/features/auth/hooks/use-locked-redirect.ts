import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';
import { useAuthFlowStore } from '../state/auth-flow-store';

// A6: tài khoản bị khóa thì giữ lý do và sang màn khóa, thay màn OTP.
export function useLockedRedirect(): (message: string) => void {
  const router = useRouter();
  const setLockReason = useAuthFlowStore((state) => state.setLockReason);
  return useCallback(
    (message: string) => {
      setLockReason(message);
      router.replace(ROUTES.locked as never);
    },
    [setLockReason, router],
  );
}
