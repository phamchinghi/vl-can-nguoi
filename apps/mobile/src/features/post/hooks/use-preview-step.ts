import { useCallback, useMemo } from 'react';
import { useRouter } from 'expo-router';
import type { JobDetail } from '@can-nguoi/shared';
import { useAreas } from '@/features/catalog';
import { useSessionStore } from '@/store/session-store';
import { toPreviewJob } from '../lib/to-preview-job';
import { validatePostForm } from '../lib/validate-post-form';
import { usePostDraftStore } from '../state/post-draft-store';
import { useSubmitJob, type SubmitJob } from './use-submit-job';

export interface PreviewStep {
  job: JobDetail | null;
  submitJob: SubmitJob;
  onSubmit: () => void;
  onEdit: () => void;
  now: Date;
}

function usePreviewJob(now: Date): JobDetail | null {
  const values = usePostDraftStore((state) => state.values);
  const user = useSessionStore((state) => state.user);
  const { areas } = useAreas();
  const areaName = areas.find((area) => area.id === values.areaId)?.name ?? '';
  return user ? toPreviewJob({ values, user, areaName, now }) : null;
}

// Bước 3: dựng tin như người tìm việc sẽ thấy rồi gửi lên máy chủ.
export function usePreviewStep(): PreviewStep {
  const router = useRouter();
  const values = usePostDraftStore((state) => state.values);
  const submitJob = useSubmitJob();
  const now = useMemo(() => new Date(), []);
  const job = usePreviewJob(now);
  const { submit } = submitJob;
  const onSubmit = useCallback(() => {
    const { input } = validatePostForm(values, new Date());
    if (input) submit(input);
  }, [values, submit]);
  return { job, submitJob, onSubmit, onEdit: router.back, now };
}
