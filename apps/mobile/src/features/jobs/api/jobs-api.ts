import type { JobDetailResponse, JobListPage } from '@can-nguoi/shared';
import { API_PATHS, QUERY_PARAMS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';
import { buildQueryString } from '@/lib/api/query-string';

export type JobSearchParams = Record<string, string>;

export function fetchJobPage(
  client: ApiClient,
  page: number,
  search: JobSearchParams = {},
): Promise<JobListPage> {
  const query = buildQueryString({ [QUERY_PARAMS.page]: page, ...search });
  return client.get(`${API_PATHS.jobs}?${query}`);
}

export function fetchJobDetail(client: ApiClient, id: string): Promise<JobDetailResponse> {
  return client.get(API_PATHS.jobDetail(id));
}
