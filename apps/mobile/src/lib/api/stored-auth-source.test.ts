import type { SessionUser } from '@can-nguoi/shared';
import type { SessionStorage, StoredSession } from '@/lib/storage/session-storage';
import { StoredAuthSource } from './stored-auth-source';

const USER: SessionUser = {
  id: 'u1',
  displayName: 'A',
  role: 'seeker',
  areaId: null,
  isVerified: false,
};
const SESSION: StoredSession = { tokens: { accessToken: 'a1', refreshToken: 'r1' }, user: USER };

function storageWith(session: StoredSession | null): SessionStorage {
  return {
    load: jest.fn().mockResolvedValue(session),
    save: jest.fn().mockResolvedValue(undefined),
    clear: jest.fn().mockResolvedValue(undefined),
  };
}

describe('StoredAuthSource', () => {
  it('đọc access token đã lưu', async () => {
    const source = new StoredAuthSource(storageWith(SESSION), jest.fn());
    await expect(source.getAccessToken()).resolves.toBe('a1');
  });

  it('chưa đăng nhập thì không có token và không đổi được', async () => {
    const refresh = jest.fn();
    const source = new StoredAuthSource(storageWith(null), refresh);
    await expect(source.getAccessToken()).resolves.toBeNull();
    await expect(source.refreshAccessToken()).resolves.toBeNull();
    expect(refresh).not.toHaveBeenCalled();
  });

  it('đổi token xong thì lưu cặp mới', async () => {
    const storage = storageWith(SESSION);
    const refresh = jest.fn().mockResolvedValue({ accessToken: 'a2', refreshToken: 'r2' });
    const source = new StoredAuthSource(storage, refresh);
    await expect(source.refreshAccessToken()).resolves.toBe('a2');
    expect(refresh).toHaveBeenCalledWith('r1');
    expect(storage.save).toHaveBeenCalledWith({
      ...SESSION,
      tokens: { accessToken: 'a2', refreshToken: 'r2' },
    });
  });

  it('các yêu cầu đồng thời dùng chung một lần đổi', async () => {
    const refresh = jest.fn().mockResolvedValue({ accessToken: 'a2', refreshToken: 'r2' });
    const source = new StoredAuthSource(storageWith(SESSION), refresh);
    await Promise.all([source.refreshAccessToken(), source.refreshAccessToken()]);
    expect(refresh).toHaveBeenCalledTimes(1);
  });

  it('refresh token bị từ chối thì trả null', async () => {
    const refresh = jest.fn().mockRejectedValue(new Error('401'));
    const source = new StoredAuthSource(storageWith(SESSION), refresh);
    await expect(source.refreshAccessToken()).resolves.toBeNull();
  });
});
