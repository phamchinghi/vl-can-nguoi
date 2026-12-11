import { MESSAGES } from '@can-nguoi/shared';
import type { JobMutations } from '../hooks/use-job-mutations';
import type { JobSheets } from '../hooks/use-job-sheets';
import { useSheetActions, type SheetActions } from '../hooks/use-sheet-actions';
import { ConfirmSheet } from './confirm-sheet';
import { ExtendSheet } from './extend-sheet';
import { JobActionsSheet } from './job-actions-sheet';

interface HostProps {
  sheets: JobSheets;
  mutations: JobMutations;
}

interface ConfirmHostProps {
  sheets: JobSheets;
  isBusy: boolean;
  actions: SheetActions;
}

function FillSheet({ sheets, isBusy, actions }: ConfirmHostProps) {
  return (
    <ConfirmSheet
      isVisible={sheets.sheet?.kind === 'fill'}
      title={MESSAGES.myJobs.fillConfirmTitle}
      body={MESSAGES.myJobs.fillConfirmBody}
      isBusy={isBusy}
      onConfirm={actions.confirmFill}
      onCancel={sheets.close}
    />
  );
}

function DeleteSheet({ sheets, isBusy, actions }: ConfirmHostProps) {
  return (
    <ConfirmSheet
      isVisible={sheets.sheet?.kind === 'delete'}
      title={MESSAGES.myJobs.deleteConfirmTitle}
      body={MESSAGES.myJobs.deleteConfirmBody}
      isBusy={isBusy}
      onConfirm={actions.confirmDelete}
      onCancel={sheets.close}
    />
  );
}

function ExtendHost({ sheets, isBusy, actions }: ConfirmHostProps) {
  const { sheet } = sheets;
  return (
    <ExtendSheet
      isVisible={sheet?.kind === 'extend'}
      isUrgent={sheet?.job.isUrgent ?? false}
      isBusy={isBusy}
      onSubmit={actions.confirmExtend}
      onClose={sheets.close}
    />
  );
}

// Các khung của một tin: menu thao tác, gia hạn, xác nhận Đã tuyển đủ và Xóa.
export function JobSheetsHost({ sheets, mutations }: HostProps) {
  const { sheet, close, choose } = sheets;
  const actions = useSheetActions(sheets, mutations);
  const props = { sheets, isBusy: mutations.isBusy, actions };
  const menuJob = sheet?.kind === 'menu' ? sheet.job : null;
  return (
    <>
      <JobActionsSheet job={menuJob} onChoose={choose} onClose={close} />
      <ExtendHost {...props} />
      <FillSheet {...props} />
      <DeleteSheet {...props} />
    </>
  );
}
