import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';

export interface JobNavigation {
  openJob: (id: string) => void;
  goBack: () => void;
  goHome: () => void;
}

export function useJobNavigation(): JobNavigation {
  const router = useRouter();
  return {
    openJob: (id) => router.push(ROUTES.jobDetail(id) as never),
    goBack: () => (router.canGoBack() ? router.back() : router.replace(ROUTES.home as never)),
    goHome: () => router.replace(ROUTES.home as never),
  };
}
