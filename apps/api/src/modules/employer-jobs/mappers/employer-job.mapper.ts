import type {
  EditJobInput,
  EmployerJobDetail,
  EmployerJobSummary,
  JobActionResult,
} from '@can-nguoi/shared';
import { toContact, toContent, toPay } from '../../job-posting/mappers/new-job.mapper';
import type {
  EditableJobData,
  EmployerJobRecord,
  EmployerJobRow,
  JobLifecyclePatch,
} from '../employer-jobs.types';
import { listAvailableActions } from '../policies/job-actions.policy';

export function toSummary(row: EmployerJobRow, now: Date): EmployerJobSummary {
  return {
    id: row.id,
    title: row.title,
    status: row.status,
    isUrgent: row.isUrgent,
    expiresAt: row.expiresAt?.toISOString() ?? null,
    viewCount: row.viewCount,
    contactClickCount: row.contactClickCount,
    hiddenReason: row.hiddenReason,
    actions: listAvailableActions(row, now),
  };
}

const toDateString = (date: Date): string => date.toISOString().slice(0, 'YYYY-MM-DD'.length);

// Chỉ chủ tin gọi tới đây nên được trả liên hệ (BR-33 chỉ cấm ở API công khai).
export function toDetail(record: EmployerJobRecord): EmployerJobDetail {
  const { id, status, content } = record;
  return { ...content, id, status, startDate: toDateString(content.startDate) };
}

export function toEditableData(input: EditJobInput): EditableJobData {
  return { ...toContent(input), ...toPay(input), contact: toContact(input) };
}

export function toActionResult(
  record: EmployerJobRecord,
  lifecycle: JobLifecyclePatch,
): JobActionResult {
  const { status = record.status, expiresAt = record.expiresAt } = lifecycle;
  return { id: record.id, status, expiresAt: expiresAt?.toISOString() ?? null };
}
