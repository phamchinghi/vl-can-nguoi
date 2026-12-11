import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { CreateReportInput } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { useSessionStore } from '@/store/session-store';
import { useToastStore } from '@/store/toast-store';
import { submitReport } from '../lib/submit-report';

export interface ReportSubmitter {
  submit: (input: CreateReportInput) => Promise<void>;
  isBusy: boolean;
}

export function useSubmitReport(jobId: string, onDone: () => void): ReportSubmitter {
  const { api } = useServices();
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.user?.id ?? '');
  const show = useToastStore((state) => state.show);
  const [isBusy, setIsBusy] = useState(false);
  const markReported = useCallback(
    () => queryClient.setQueryData(QUERY_KEYS.report.mine(userId, jobId), { isReported: true }),
    [queryClient, userId, jobId],
  );
  const submit = useCallback(
    async (input: CreateReportInput) => {
      setIsBusy(true);
      await submitReport({ api, markReported, show, onDone }, jobId, input);
      setIsBusy(false);
    },
    [api, markReported, show, onDone, jobId],
  );
  return { submit, isBusy };
}
