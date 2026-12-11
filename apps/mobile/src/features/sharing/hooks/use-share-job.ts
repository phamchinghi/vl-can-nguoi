import { useCallback, useState } from 'react';
import type { ApiClient } from '@/lib/api/api-client';
import { useServices } from '@/providers/services-provider';
import { shareJob } from '../api/share-job';

export interface ShareJobState {
  share: () => Promise<void>;
  isSharing: boolean;
  hasError: boolean;
}

async function tryShare(api: ApiClient, jobId: string): Promise<boolean> {
  try {
    await shareJob(api, jobId);
    return true;
  } catch {
    return false;
  }
}

export function useShareJob(jobId: string): ShareJobState {
  const { api } = useServices();
  const [isSharing, setSharing] = useState(false);
  const [hasError, setError] = useState(false);
  const share = useCallback(async () => {
    setSharing(true);
    setError(!(await tryShare(api, jobId)));
    setSharing(false);
  }, [api, jobId]);
  return { share, isSharing, hasError };
}
