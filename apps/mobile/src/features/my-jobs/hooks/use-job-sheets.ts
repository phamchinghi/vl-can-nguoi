import { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import { JobAction, type EmployerJobSummary } from '@can-nguoi/shared';
import { ROUTES } from '@/constants/routes';
import { useRepostJob } from '@/features/post';

export type SheetKind = 'menu' | 'extend' | 'fill' | 'delete';

export interface OpenSheet {
  kind: SheetKind;
  job: EmployerJobSummary;
}

export interface JobSheets {
  sheet: OpenSheet | null;
  open: (job: EmployerJobSummary) => void;
  askDelete: (job: EmployerJobSummary) => void;
  close: () => void;
  choose: (action: JobAction) => void;
}

const SHEET_BY_ACTION: Partial<Record<JobAction, SheetKind>> = {
  [JobAction.Extend]: 'extend',
  [JobAction.Fill]: 'fill',
  [JobAction.Delete]: 'delete',
};

// Sửa và Đăng lại chuyển sang màn khác; các thao tác còn lại mở khung tương ứng.
function useLeaveActions() {
  const router = useRouter();
  const { repost } = useRepostJob();
  return useCallback(
    (action: JobAction, id: string) => {
      if (action === JobAction.Edit) router.push(ROUTES.myJobEdit(id) as never);
      if (action === JobAction.Repost) void repost(id);
    },
    [router, repost],
  );
}

export function useJobSheets(): JobSheets {
  const leave = useLeaveActions();
  const [sheet, setSheet] = useState<OpenSheet | null>(null);
  const open = useCallback((job: EmployerJobSummary) => setSheet({ kind: 'menu', job }), []);
  const askDelete = useCallback((job: EmployerJobSummary) => setSheet({ kind: 'delete', job }), []);
  const close = useCallback(() => setSheet(null), []);
  const choose = useCallback(
    (action: JobAction) => {
      const kind = SHEET_BY_ACTION[action];
      if (sheet && kind) return setSheet({ kind, job: sheet.job });
      if (sheet) leave(action, sheet.job.id);
      setSheet(null);
    },
    [sheet, leave],
  );
  return { sheet, open, askDelete, close, choose };
}
