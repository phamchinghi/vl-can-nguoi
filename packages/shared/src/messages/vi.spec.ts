import { ErrorCode } from '../constants/error-codes';
import { MESSAGES } from './vi';

describe('MESSAGES.errors', () => {
  it('có câu chữ cho mọi mã lỗi', () => {
    const codes = Object.values(ErrorCode);
    codes.forEach((code) => expect(MESSAGES.errors[code]).toBeTruthy());
  });
});
