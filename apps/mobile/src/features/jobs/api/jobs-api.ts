import type { JobListPage } from '@can-nguoi/shared';
import { API_PATHS, QUERY_PARAMS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';

export function fetchJobPage(client: ApiClient, page: number): Promise<JobListPage> {
  return client.get(`${API_PATHS.jobs}?${QUERY_PARAMS.page}=${page}`);
}
