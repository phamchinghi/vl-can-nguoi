import { ErrorCode, MESSAGES, phoneSchema } from '@can-nguoi/shared';
import { getErrorMessage } from '@/lib/api/error-message';

export interface SubmitPhoneDeps {
  phone: string;
  requestOtp: (phone: string) => Promise<unknown>;
  onSent: (normalizedPhone: string) => void;
  onError: (message: string | null) => void;
}

// A1: sai định dạng thì không gọi API. AC-02: gửi đi số đã chuẩn hóa.
export async function submitPhone({
  phone,
  requestOtp,
  onSent,
  onError,
}: SubmitPhoneDeps): Promise<void> {
  const parsed = phoneSchema.safeParse(phone);
  if (!parsed.success) return onError(MESSAGES.errors[ErrorCode.PhoneInvalid]);
  onError(null);
  try {
    await requestOtp(parsed.data);
    onSent(parsed.data);
  } catch (error) {
    onError(getErrorMessage(error));
  }
}
