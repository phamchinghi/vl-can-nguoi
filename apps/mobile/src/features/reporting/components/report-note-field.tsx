import { MESSAGES, REPORT_LIMITS, ReportReason } from '@can-nguoi/shared';
import { TextField } from '@/components/text-field';

interface ReportNoteFieldProps {
  reason: ReportReason | null;
  note: string;
  onChange: (note: string) => void;
}

export function ReportNoteField({ reason, note, onChange }: ReportNoteFieldProps) {
  const isOther = reason === ReportReason.Other;
  const hint = isOther ? MESSAGES.report.noteRequiredPlaceholder : MESSAGES.report.notePlaceholder;
  return (
    <TextField
      label={MESSAGES.report.noteLabel}
      placeholder={hint}
      maxLength={REPORT_LIMITS.noteMaxLength}
      multiline
      isRequired={isOther}
      value={note}
      onChangeText={onChange}
    />
  );
}
