import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { ROUTES } from '@/constants/routes';
import { useSessionExpiry } from './use-session-expiry';

// FN-02: hủy phiên trên máy, xóa dữ liệu tạm theo tài khoản (tin đã lưu, hồ sơ...) rồi về Trang chủ như khách.
export function useLogout(): () => Promise<void> {
  const { endSession } = useSessionExpiry();
  const queryClient = useQueryClient();
  const router = useRouter();
  return useCallback(async () => {
    await endSession();
    queryClient.clear();
    router.replace(ROUTES.home as never);
  }, [endSession, queryClient, router]);
}
