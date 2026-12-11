import type { SavedJobIds, SavedJobList } from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';

const AUTHENTICATED = { authenticated: true } as const;

export function fetchSavedJobs(client: ApiClient): Promise<SavedJobList> {
  return client.get(API_PATHS.savedJobs, AUTHENTICATED);
}

export function fetchSavedIds(client: ApiClient): Promise<SavedJobIds> {
  return client.get(API_PATHS.savedJobIds, AUTHENTICATED);
}

export function saveJob(client: ApiClient, jobId: string): Promise<void> {
  return client.put(API_PATHS.savedJob(jobId), {}, AUTHENTICATED);
}

export function unsaveJob(client: ApiClient, jobId: string): Promise<void> {
  return client.delete(API_PATHS.savedJob(jobId), AUTHENTICATED);
}

export function clearStoppedJobs(client: ApiClient): Promise<void> {
  return client.delete(API_PATHS.savedJobsStopped, AUTHENTICATED);
}
