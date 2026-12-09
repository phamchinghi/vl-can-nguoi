import type { ErrorCode } from '@can-nguoi/shared';

export interface ApiFieldError {
  field: string;
  code: string;
}

export interface ApiErrorOptions {
  status: number;
  details?: ApiFieldError[];
}

// Lỗi từ API; `message` đã là câu tiếng Việt lấy từ máy chủ hoặc kho chữ.
export class ApiError extends Error {
  readonly status: number;
  readonly details: ApiFieldError[];

  constructor(
    readonly code: ErrorCode,
    message: string,
    options: ApiErrorOptions,
  ) {
    super(message);
    this.status = options.status;
    this.details = options.details ?? [];
  }
}
