import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ErrorCode, TIME, minutesToSeconds, type JobContact } from '@can-nguoi/shared';
import { useSessionExpiry } from '@/features/auth';
import { QUERY_KEYS } from '@/constants/query-keys';
import { ApiError } from '@/lib/api/api-error';
import { getErrorMessage } from '@/lib/api/error-message';
import { useServices } from '@/providers/services-provider';
import { useSessionStore } from '@/store/session-store';
import { fetchJobContact } from '../api/contact-api';

const CONTACT_CACHE_MINUTES = 5;
const CONTACT_CACHE_MS = minutesToSeconds(CONTACT_CACHE_MINUTES) * TIME.millisPerSecond;

export interface JobContactState {
  contact: JobContact | undefined;
  isLoading: boolean;
  errorText: string | null;
  retry: () => void;
}

// FN-11 A2: bị khóa giữa chừng thì đăng xuất; hết phiên thì về trạng thái khách.
function useExpiryReaction(error: unknown): void {
  const { endSession, onAccountLocked } = useSessionExpiry();
  useEffect(() => {
    if (!(error instanceof ApiError)) return;
    if (error.code === ErrorCode.AccountLocked) void onAccountLocked(error.message);
    if (error.code === ErrorCode.Unauthorized) void endSession();
  }, [error, endSession, onAccountLocked]);
}

export function useJobContact(jobId: string, userId: string): JobContactState {
  const { api } = useServices();
  const query = useQuery({
    queryKey: QUERY_KEYS.jobs.contact(userId, jobId),
    queryFn: () => fetchJobContact(api, jobId),
    retry: false,
    staleTime: CONTACT_CACHE_MS,
    gcTime: CONTACT_CACHE_MS,
  });
  useExpiryReaction(query.error);
  return {
    contact: query.data,
    isLoading: query.isLoading,
    errorText: query.isError ? getErrorMessage(query.error) : null,
    retry: () => void query.refetch(),
  };
}

export function useViewerId(): string | null {
  return useSessionStore((state) => state.user?.id ?? null);
}
