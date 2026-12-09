import type { ContactChannel, JobContact } from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';

const AUTHENTICATED = { authenticated: true } as const;

export function fetchJobContact(api: ApiClient, jobId: string): Promise<JobContact> {
  return api.get<JobContact>(API_PATHS.jobContact(jobId), AUTHENTICATED);
}

export function postContactClick(
  api: ApiClient,
  jobId: string,
  channel: ContactChannel,
): Promise<void> {
  return api.post<void>(API_PATHS.jobContactClicks(jobId), { channel }, AUTHENTICATED);
}
