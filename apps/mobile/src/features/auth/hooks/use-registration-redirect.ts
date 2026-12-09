import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';
import { useAuthFlowStore } from '../state/auth-flow-store';

// Số mới: giữ token đăng ký rồi sang bước chọn vai trò (tài khoản chưa được tạo, A8).
export function useRegistrationRedirect(): (registrationToken: string) => void {
  const router = useRouter();
  const setRegistrationToken = useAuthFlowStore((state) => state.setRegistrationToken);
  return useCallback(
    (registrationToken: string) => {
      setRegistrationToken(registrationToken);
      router.push(ROUTES.role as never);
    },
    [setRegistrationToken, router],
  );
}
