import { MESSAGES } from '@can-nguoi/shared';
import { ApiError } from './api-error';

export function getErrorMessage(error: unknown): string {
  return error instanceof ApiError ? error.message : MESSAGES.common.genericError;
}
