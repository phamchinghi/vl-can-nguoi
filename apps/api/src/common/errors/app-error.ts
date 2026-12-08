import { HttpStatus } from '@nestjs/common';
import type { ErrorCode, MessageParams } from '@can-nguoi/shared';
import { ERROR_HTTP_STATUS } from './error-status';

export interface ErrorDetail {
  field: string;
  code: string;
}

export interface AppErrorOptions {
  params?: MessageParams;
  details?: ErrorDetail[];
}

// Lỗi nghiệp vụ có mã. Câu chữ hiển thị lấy từ MESSAGES.errors theo mã.
export class AppError extends Error {
  readonly status: HttpStatus;
  readonly params?: MessageParams;
  readonly details?: ErrorDetail[];

  constructor(
    readonly code: ErrorCode,
    options: AppErrorOptions = {},
  ) {
    super(code);
    this.status = ERROR_HTTP_STATUS[code];
    this.params = options.params;
    this.details = options.details;
  }
}
