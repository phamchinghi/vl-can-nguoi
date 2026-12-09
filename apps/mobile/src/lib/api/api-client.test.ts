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

describe('HttpApiClient authenticated requests', () => {
  const OK = { status: 200, json: async () => ({ ok: true }) };
  const UNAUTHORIZED = { status: 401, json: async () => ({ code: ErrorCode.Unauthorized }) };

  function authWith(access: string | null, renewed: string | null) {
    return {
      getAccessToken: jest.fn().mockResolvedValue(access),
      refreshAccessToken: jest.fn().mockResolvedValue(renewed),
    };
  }

  function sentToken(fetchFn: jest.Mock, call: number): string | undefined {
    const init = fetchFn.mock.calls[call][1] as RequestInit;
    return (init.headers as Record<string, string>).Authorization;
  }

  it('gắn access token vào yêu cầu cần đăng nhập', async () => {
    const fetchFn = jest.fn().mockResolvedValue(OK);
    const client = new HttpApiClient(BASE_URL, fetchFn, authWith('tok', null));
    await client.get(PATH, { authenticated: true });
    expect(sentToken(fetchFn, 0)).toBe('Bearer tok');
  });

  it('không gắn token vào yêu cầu công khai', async () => {
    const fetchFn = jest.fn().mockResolvedValue(OK);
    const auth = authWith('tok', null);
    await new HttpApiClient(BASE_URL, fetchFn, auth).get(PATH);
    expect(auth.getAccessToken).not.toHaveBeenCalled();
  });

  it('gặp 401 thì đổi token một lần rồi gửi lại', async () => {
    const fetchFn = jest.fn().mockResolvedValueOnce(UNAUTHORIZED).mockResolvedValueOnce(OK);
    const client = new HttpApiClient(BASE_URL, fetchFn, authWith('old', 'new'));
    await expect(client.get(PATH, { authenticated: true })).resolves.toEqual({ ok: true });
    expect(sentToken(fetchFn, 1)).toBe('Bearer new');
  });

  it('đổi token thất bại thì báo lỗi 401 gốc', async () => {
    const fetchFn = jest.fn().mockResolvedValue(UNAUTHORIZED);
    const client = new HttpApiClient(BASE_URL, fetchFn, authWith('old', null));
    const error = await client.get(PATH, { authenticated: true }).catch((e: unknown) => e);
    expect((error as ApiError).code).toBe(ErrorCode.Unauthorized);
    expect(fetchFn).toHaveBeenCalledTimes(1);
  });
});
