import { useState, type Dispatch, type SetStateAction } from 'react';
import type { CreateReportInput, ReportReason } from '@can-nguoi/shared';
import { toReportInput } from '../lib/report-form';

export interface ReportDraftState {
  reason: ReportReason | null;
  setReason: Dispatch<SetStateAction<ReportReason | null>>;
  note: string;
  setNote: Dispatch<SetStateAction<string>>;
  input: CreateReportInput | null;
}

export function useReportDraft(): ReportDraftState {
  const [reason, setReason] = useState<ReportReason | null>(null);
  const [note, setNote] = useState('');
  return { reason, setReason, note, setNote, input: toReportInput({ reason, note }) };
}
