import { useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { ProfileView, UpdateProfileInput } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { useSessionStore } from '@/store/session-store';
import { useToastStore } from '@/store/toast-store';
import { submitProfile } from '../lib/submit-profile';
import { useSyncSessionUser } from './use-sync-session-user';

export function useSaveProfile(): (input: UpdateProfileInput) => Promise<void> {
  const { api } = useServices();
  const queryClient = useQueryClient();
  const user = useSessionStore((state) => state.user);
  const show = useToastStore((state) => state.show);
  const syncUser = useSyncSessionUser();
  const cache = useCallback(
    (profile: ProfileView) => {
      if (user) queryClient.setQueryData(QUERY_KEYS.profile.detail(user.id), profile);
    },
    [queryClient, user],
  );
  return useCallback(
    async (input) => {
      if (user) await submitProfile({ api, user, cache, syncUser, show }, input);
    },
    [api, user, cache, syncUser, show],
  );
}
