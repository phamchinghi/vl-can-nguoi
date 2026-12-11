import { createReportSchema, type CreateReportInput, type ReportReason } from '@can-nguoi/shared';

export interface ReportDraft {
  reason: ReportReason | null;
  note: string;
}

// Trả về dữ liệu gửi đi, hoặc null khi chưa hợp lệ (chưa chọn lý do, hoặc chọn Khác mà thiếu ghi chú).
export function toReportInput(draft: ReportDraft): CreateReportInput | null {
  const result = createReportSchema.safeParse({ reason: draft.reason, note: draft.note });
  return result.success ? result.data : null;
}
