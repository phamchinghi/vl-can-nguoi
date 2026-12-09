import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';
import { useAuthFlowStore } from '../state/auth-flow-store';

// BR-31: mở đăng nhập và nhớ trang hiện tại để quay lại sau khi xong.
export function useLoginRedirect(): (returnTo: string) => void {
  const router = useRouter();
  const setReturnTo = useAuthFlowStore((state) => state.setReturnTo);
  return useCallback(
    (returnTo: string) => {
      setReturnTo(returnTo);
      router.push(ROUTES.login as never);
    },
    [setReturnTo, router],
  );
}
