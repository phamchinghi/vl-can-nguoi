import { useCallback, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { ErrorCode, MESSAGES } from '@can-nguoi/shared';
import { ApiError } from '@/lib/api/api-error';
import { getErrorMessage } from '@/lib/api/error-message';
import { useServices } from '@/providers/services-provider';
import { createJob } from '../api/post-api';
import type { PostingInput } from '../lib/posting-input';
import { useFinishPosting } from './use-finish-posting';

const NETWORK_STATUS = 0;

export interface SubmitJob {
  errorText: string | null;
  isLimitReached: boolean;
  isBusy: boolean;
  submit: (input: PostingInput) => void;
  closeLimit: () => void;
}

function describeError(error: unknown): string {
  const isOffline = error instanceof ApiError && error.status === NETWORK_STATUS;
  return isOffline ? MESSAGES.post.offlineRetry : getErrorMessage(error);
}

function isLimitError(error: unknown): boolean {
  return error instanceof ApiError && error.code === ErrorCode.JobActiveLimitReached;
}

// Đăng tin; lỗi mạng giữ nguyên nội dung đã nhập (A5), vượt 10 tin mở khung hạn mức (A2).
export function useSubmitJob(): SubmitJob {
  const { api } = useServices();
  const finish = useFinishPosting();
  const [isLimitReached, setIsLimitReached] = useState(false);
  const mutation = useMutation({
    mutationFn: (input: PostingInput) => createJob(api, input),
    onSuccess: finish,
    onError: (error) => setIsLimitReached(isLimitError(error)),
  });
  const closeLimit = useCallback(() => setIsLimitReached(false), []);
  const hasPlainError = mutation.isError && !isLimitReached;
  const errorText = hasPlainError ? describeError(mutation.error) : null;
  return {
    errorText,
    isLimitReached,
    isBusy: mutation.isPending,
    submit: mutation.mutate,
    closeLimit,
  };
}
