import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import type { ProfileView } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { useSessionStore } from '@/store/session-store';
import { fetchProfile } from '../api/profile-api';

export function useProfile(): UseQueryResult<ProfileView> {
  const { api } = useServices();
  const userId = useSessionStore((state) => state.user?.id ?? '');
  return useQuery({
    queryKey: QUERY_KEYS.profile.detail(userId),
    queryFn: () => fetchProfile(api),
    enabled: userId !== '',
  });
}
