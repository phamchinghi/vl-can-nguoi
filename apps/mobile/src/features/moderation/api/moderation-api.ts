import type {
  ModerationActionInput,
  ModerationDetail,
  ModerationQueue,
  ModerationResult,
} from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';

const AUTHENTICATED = { authenticated: true } as const;

export function fetchQueue(client: ApiClient): Promise<ModerationQueue> {
  return client.get(API_PATHS.moderationQueue, AUTHENTICATED);
}

export function fetchDetail(client: ApiClient, jobId: string): Promise<ModerationDetail> {
  return client.get(API_PATHS.moderationItem(jobId), AUTHENTICATED);
}

export function sendDecision(
  client: ApiClient,
  jobId: string,
  input: ModerationActionInput,
): Promise<ModerationResult> {
  return client.post(API_PATHS.moderationAction(jobId), input, AUTHENTICATED);
}
