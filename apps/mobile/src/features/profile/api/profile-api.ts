import type {
  ChangeRoleInput,
  ChangeRoleResult,
  ProfileView,
  UpdateProfileInput,
} from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';

const AUTHENTICATED = { authenticated: true } as const;

export function fetchProfile(client: ApiClient): Promise<ProfileView> {
  return client.get(API_PATHS.profile, AUTHENTICATED);
}

export function updateProfile(client: ApiClient, input: UpdateProfileInput): Promise<ProfileView> {
  return client.put(API_PATHS.profile, input, AUTHENTICATED);
}

export function changeRole(client: ApiClient, input: ChangeRoleInput): Promise<ChangeRoleResult> {
  return client.post(API_PATHS.role, input, AUTHENTICATED);
}
