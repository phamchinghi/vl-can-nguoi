import type { JobListPage } from '@can-nguoi/shared';
import { API_PATHS, QUERY_PARAMS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';
import { buildQueryString } from '@/lib/api/query-string';

const FIRST_PAGE = 1;

export async function fetchResultCount(
  client: ApiClient,
  params: Record<string, string>,
): Promise<number> {
  const query = buildQueryString({ [QUERY_PARAMS.page]: FIRST_PAGE, ...params });
  const page = await client.get<JobListPage>(`${API_PATHS.jobs}?${query}`);
  return page.total;
}
