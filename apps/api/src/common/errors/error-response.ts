import { HttpException, HttpStatus } from '@nestjs/common';
import { ErrorCode, MESSAGES, formatMessage } from '@can-nguoi/shared';
import { AppError, type ErrorDetail } from './app-error';

export interface ErrorResponseBody {
  statusCode: number;
  code: ErrorCode;
  message: string;
  details?: ErrorDetail[];
}

export interface ErrorResponse {
  status: HttpStatus;
  body: ErrorResponseBody;
}

function fromAppError(error: AppError): ErrorResponse {
  const message = formatMessage(MESSAGES.errors[error.code], error.params);
  const body = { statusCode: error.status, code: error.code, message, details: error.details };
  return { status: error.status, body };
}

function fromHttpException(error: HttpException): ErrorResponse {
  const status = error.getStatus();
  const code = status === HttpStatus.NOT_FOUND ? ErrorCode.NotFound : ErrorCode.Forbidden;
  const body = { statusCode: status, code, message: MESSAGES.errors[code] };
  return { status, body };
}

function fromUnknown(): ErrorResponse {
  const status = HttpStatus.INTERNAL_SERVER_ERROR;
  const code = ErrorCode.Internal;
  return { status, body: { statusCode: status, code, message: MESSAGES.errors[code] } };
}

export function toErrorResponse(error: unknown): ErrorResponse {
  if (error instanceof AppError) return fromAppError(error);
  if (error instanceof HttpException) return fromHttpException(error);
  return fromUnknown();
}
