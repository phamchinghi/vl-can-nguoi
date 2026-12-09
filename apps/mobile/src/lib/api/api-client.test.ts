import { ErrorCode, MESSAGES } from '@can-nguoi/shared';
import { HttpApiClient } from './api-client';
import { ApiError } from './api-error';

const BASE_URL = 'http://api.test';
const PATH = '/x';

function respondWith(status: number, body: unknown): typeof fetch {
  return jest.fn().mockResolvedValue({ status, json: async () => body });
}

describe('HttpApiClient', () => {
  it('trả dữ liệu khi thành công', async () => {
    const client = new HttpApiClient(BASE_URL, respondWith(200, { ok: true }));
    await expect(client.post(PATH, {})).resolves.toEqual({ ok: true });
  });

  it('đổi phản hồi lỗi thành ApiError với câu tiếng Việt của máy chủ', async () => {
    const body = { code: ErrorCode.OtpWrong, message: 'Mã không đúng, bạn còn 4 lần thử' };
    const client = new HttpApiClient(BASE_URL, respondWith(400, body));
    const error = await client.post(PATH, {}).catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).code).toBe(ErrorCode.OtpWrong);
    expect((error as ApiError).message).toBe(body.message);
  });

  it('mất mạng thì báo ngoại tuyến', async () => {
    const client = new HttpApiClient(BASE_URL, jest.fn().mockRejectedValue(new Error('network')));
    const error = await client.get(PATH).catch((caught: unknown) => caught);
    expect((error as ApiError).message).toBe(MESSAGES.common.offline);
  });
});
