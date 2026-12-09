import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';
import { useAuthFlowStore } from '../state/auth-flow-store';

export function useOtpSentRedirect(): (normalizedPhone: string) => void {
  const router = useRouter();
  const setPhone = useAuthFlowStore((state) => state.setPhone);
  return useCallback(
    (normalizedPhone: string) => {
      setPhone(normalizedPhone);
      router.push(ROUTES.otp as never);
    },
    [setPhone, router],
  );
}
