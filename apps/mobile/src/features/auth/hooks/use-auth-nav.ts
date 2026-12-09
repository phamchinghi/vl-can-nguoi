import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';

export interface AuthNav {
  goBack: () => void;
  close: () => void;
}

export function useAuthNav(): AuthNav {
  const router = useRouter();
  const goBack = useCallback(() => router.back(), [router]);
  const close = useCallback(() => router.replace(ROUTES.home as never), [router]);
  return { goBack, close };
}
