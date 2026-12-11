import { ReportReason } from '../constants/enums';
import { FieldErrorCode } from '../constants/error-codes';
import { REPORT_LIMITS } from '../constants/limits';
import { createReportSchema } from './report';

function firstCode(input: unknown): string | undefined {
  const result = createReportSchema.safeParse(input);
  return result.success ? undefined : result.error.issues[0]?.message;
}

describe('createReportSchema (FN-15)', () => {
  it('accepts a reason without a note', () => {
    expect(firstCode({ reason: ReportReason.Scam })).toBeUndefined();
  });

  it('A2: "Khác" without a note is rejected', () => {
    expect(firstCode({ reason: ReportReason.Other })).toBe(FieldErrorCode.ReportNoteRequired);
    expect(firstCode({ reason: ReportReason.Other, note: '   ' })).toBe(
      FieldErrorCode.ReportNoteRequired,
    );
  });

  it('accepts "Khác" with a note', () => {
    expect(firstCode({ reason: ReportReason.Other, note: 'Sai địa chỉ' })).toBeUndefined();
  });

  it('rejects a note over the limit', () => {
    const note = 'a'.repeat(REPORT_LIMITS.noteMaxLength + 1);
    expect(firstCode({ reason: ReportReason.WrongInfo, note })).toBe(
      FieldErrorCode.ReportNoteTooLong,
    );
  });

  it('rejects an unknown reason', () => {
    expect(firstCode({ reason: 'xxx' })).toBe(FieldErrorCode.ReportReasonInvalid);
  });
});
