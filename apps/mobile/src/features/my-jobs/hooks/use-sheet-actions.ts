import { useCallback } from 'react';
import type { JobMutations } from './use-job-mutations';
import type { JobSheets } from './use-job-sheets';

export interface SheetActions {
  confirmFill: () => Promise<void>;
  confirmDelete: () => Promise<void>;
  confirmExtend: (days: number) => Promise<void>;
}

// Chạy thao tác của tin đang mở khung rồi đóng khung (kết quả báo qua thông báo chung).
export function useSheetActions(sheets: JobSheets, mutations: JobMutations): SheetActions {
  const { sheet, close } = sheets;
  const confirmFill = useCallback(async () => {
    if (sheet) await mutations.fill(sheet.job.id);
    close();
  }, [sheet, mutations, close]);
  const confirmDelete = useCallback(async () => {
    if (sheet) await mutations.remove(sheet.job.id);
    close();
  }, [sheet, mutations, close]);
  const confirmExtend = useCallback(
    async (days: number) => {
      if (sheet) await mutations.extend({ id: sheet.job.id, days });
      close();
    },
    [sheet, mutations, close],
  );
  return { confirmFill, confirmDelete, confirmExtend };
}
