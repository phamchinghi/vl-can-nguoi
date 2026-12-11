import { useRouter } from 'expo-router';
import { TopNav } from '@/components/top-nav';
import { ROUTES } from '@/constants/routes';

export function ProfileTopBar() {
  const router = useRouter();
  return <TopNav onBack={() => router.replace(ROUTES.account as never)} />;
}
