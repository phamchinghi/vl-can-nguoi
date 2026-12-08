import { PipeTransform } from '@nestjs/common';
import { ErrorCode } from '@can-nguoi/shared';
import type { ZodType } from 'zod';
import { AppError, type ErrorDetail } from '../errors/app-error';

export class ZodValidationPipe<T> implements PipeTransform<unknown, T> {
  constructor(private readonly schema: ZodType<T>) {}

  transform(value: unknown): T {
    const result = this.schema.safeParse(value);
    if (result.success) return result.data;
    const details: ErrorDetail[] = result.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      code: issue.message,
    }));
    throw new AppError(ErrorCode.ValidationFailed, { details });
  }
}
