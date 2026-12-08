import { ErrorCode } from '@can-nguoi/shared';
import { z } from 'zod';
import { AppError } from '../errors/app-error';
import { ZodValidationPipe } from './zod-validation.pipe';

function catchError(run: () => unknown): AppError {
  try {
    run();
  } catch (error) {
    return error as AppError;
  }
  throw new Error('Không có lỗi nào được ném');
}

const pipe = new ZodValidationPipe(z.object({ name: z.string().min(2) }));

describe('ZodValidationPipe', () => {
  it('trả dữ liệu đã kiểm tra khi hợp lệ', () => {
    expect(pipe.transform({ name: 'An' })).toEqual({ name: 'An' });
  });

  it('ném AppError VALIDATION_FAILED kèm trường sai', () => {
    const error = catchError(() => pipe.transform({ name: 'A' }));
    expect(error).toBeInstanceOf(AppError);
    expect(error.code).toBe(ErrorCode.ValidationFailed);
    expect(error.details?.[0]?.field).toBe('name');
  });
});
