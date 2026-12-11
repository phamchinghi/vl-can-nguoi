import type {
  CategoryOption,
  CreateJobResponse,
  JobTemplateOption,
  PostingSetup,
} from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';
import type { PostingInput } from '../lib/posting-input';

const AUTHENTICATED = { authenticated: true } as const;

export function fetchPostingSetup(client: ApiClient): Promise<PostingSetup> {
  return client.get(API_PATHS.postingSetup, AUTHENTICATED);
}

export function fetchTemplates(client: ApiClient): Promise<JobTemplateOption[]> {
  return client.get(API_PATHS.templates);
}

export function fetchCategories(client: ApiClient): Promise<CategoryOption[]> {
  return client.get(API_PATHS.categories);
}

export function createJob(client: ApiClient, input: PostingInput): Promise<CreateJobResponse> {
  return client.post(API_PATHS.jobs, input, AUTHENTICATED);
}
