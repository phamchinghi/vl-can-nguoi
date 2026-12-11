import type {
  EmployerJobList,
  ExtendJobInput,
  JobActionResult,
  JobStatus,
} from '@can-nguoi/shared';
import { API_PATHS, QUERY_PARAMS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';

const AUTHENTICATED = { authenticated: true } as const;

export function fetchMyJobs(client: ApiClient, status: JobStatus): Promise<EmployerJobList> {
  const path = `${API_PATHS.employerJobs}?${QUERY_PARAMS.status}=${status}`;
  return client.get(path, AUTHENTICATED);
}

export function fillJob(client: ApiClient, id: string): Promise<JobActionResult> {
  return client.post(API_PATHS.employerJobFill(id), {}, AUTHENTICATED);
}

export function extendJob(
  client: ApiClient,
  id: string,
  input: ExtendJobInput,
): Promise<JobActionResult> {
  return client.post(API_PATHS.employerJobExtend(id), input, AUTHENTICATED);
}

export function deleteJob(client: ApiClient, id: string): Promise<JobActionResult> {
  return client.delete(API_PATHS.employerJob(id), AUTHENTICATED);
}
