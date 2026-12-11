import { useCallback } from 'react';
import { Alert } from 'react-native';
import { useQueryClient, type QueryClient } from '@tanstack/react-query';
import { MESSAGES, type SavedJobIds } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { ApiError } from '@/lib/api/api-error';
import { useServices } from '@/providers/services-provider';
import { useToastStore } from '@/store/toast-store';
import { saveJob, unsaveJob } from '../api/saved-api';
import { withSavedState } from '../lib/saved-ids-cache';
import { useViewerId } from './use-viewer-id';

function errorText(error: unknown): string {
  return error instanceof ApiError ? error.message : MESSAGES.saved.actionFailed;
}

interface SavedChange {
  jobId: string;
  shouldSave: boolean;
}

function patchIds(client: QueryClient, userId: string, change: SavedChange) {
  const key = QUERY_KEYS.saved.ids(userId);
  client.setQueryData<SavedJobIds>(key, (data) =>
    withSavedState(data, change.jobId, change.shouldSave),
  );
}

export function useSetSaved(): (jobId: string, shouldSave: boolean) => Promise<void> {
  const { api } = useServices();
  const userId = useViewerId() ?? '';
  const client = useQueryClient();
  const showToast = useToastStore((state) => state.show);
  return useCallback(
    async (jobId, shouldSave) => {
      patchIds(client, userId, { jobId, shouldSave });
      try {
        await (shouldSave ? saveJob(api, jobId) : unsaveJob(api, jobId));
        showToast(shouldSave ? MESSAGES.saved.savedNotice : MESSAGES.saved.unsavedNotice);
      } catch (error) {
        patchIds(client, userId, { jobId, shouldSave: !shouldSave });
        Alert.alert(errorText(error));
      }
      await client.invalidateQueries({ queryKey: QUERY_KEYS.saved.all });
    },
    [api, client, showToast, userId],
  );
}
