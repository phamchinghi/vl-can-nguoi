import type { JobShareResponse } from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';

export function requestJobShare(client: ApiClient, jobId: string): Promise<JobShareResponse> {
  return client.post(API_PATHS.jobShares(jobId), {});
}
