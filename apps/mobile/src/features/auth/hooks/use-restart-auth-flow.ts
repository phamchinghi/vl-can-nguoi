import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';
import { useAuthFlowStore } from '../state/auth-flow-store';

// Token đăng ký hết hạn hoặc thiếu bước: xóa trạng thái và quay về nhập số điện thoại.
export function useRestartAuthFlow(): () => void {
  const router = useRouter();
  const reset = useAuthFlowStore((state) => state.reset);
  return useCallback(() => {
    reset();
    router.replace(ROUTES.login as never);
  }, [reset, router]);
}
