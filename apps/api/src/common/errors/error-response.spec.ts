import { HttpException, HttpStatus } from '@nestjs/common';
import { ErrorCode, MESSAGES, formatMessage } from '@can-nguoi/shared';
import { AppError } from './app-error';
import { ERROR_HTTP_STATUS } from './error-status';
import { toErrorResponse } from './error-response';

describe('toErrorResponse', () => {
  it('đổi AppError thành câu tiếng Việt có điền tham số', () => {
    const error = new AppError(ErrorCode.OtpWrong, { params: { attemptsLeft: 2 } });
    const { status, body } = toErrorResponse(error);
    expect(status).toBe(ERROR_HTTP_STATUS[ErrorCode.OtpWrong]);
    expect(body.code).toBe(ErrorCode.OtpWrong);
    expect(body.message).toBe(
      formatMessage(MESSAGES.errors[ErrorCode.OtpWrong], { attemptsLeft: 2 }),
    );
  });

  it('không lộ chi tiết lỗi lạ', () => {
    const { status, body } = toErrorResponse(new Error('secret db password'));
    expect(status).toBe(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(body.message).toBe(MESSAGES.errors[ErrorCode.Internal]);
  });

  it('đổi HttpException 404 thành NOT_FOUND', () => {
    const { body } = toErrorResponse(new HttpException('x', HttpStatus.NOT_FOUND));
    expect(body.code).toBe(ErrorCode.NotFound);
  });
});
