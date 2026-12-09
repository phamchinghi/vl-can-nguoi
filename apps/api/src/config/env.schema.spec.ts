import { validateEnv } from './env.schema';

const VALID_ENV = {
  DATABASE_URL: 'postgresql://u:p@localhost:5432/db',
  REDIS_URL: 'redis://localhost:6379',
  JWT_ACCESS_SECRET: 'a'.repeat(32),
  JWT_REFRESH_SECRET: 'b'.repeat(32),
  S3_ENDPOINT: 'http://localhost:9090',
  S3_REGION: 'us-east-1',
  S3_BUCKET: 'bucket',
  S3_ACCESS_KEY: 'k',
  S3_SECRET_KEY: 's',
  PUBLIC_WEB_URL: 'http://localhost:3000',
};

describe('validateEnv', () => {
  it('chấp nhận cấu hình đủ và điền giá trị mặc định', () => {
    const env = validateEnv(VALID_ENV);
    expect(env.OTP_PROVIDER).toBe('fake');
    expect(env.PORT).toBeGreaterThan(0);
  });

  it('dừng khi thiếu biến và chỉ nêu tên biến, không nêu giá trị', () => {
    const rest: Record<string, string> = { ...VALID_ENV };
    delete rest.DATABASE_URL;
    expect(() => validateEnv(rest)).toThrow('DATABASE_URL');
  });

  it('từ chối khóa bí mật quá ngắn', () => {
    expect(() => validateEnv({ ...VALID_ENV, JWT_ACCESS_SECRET: 'short' })).toThrow(
      'JWT_ACCESS_SECRET',
    );
  });

  it('không cho dùng OTP giả ở production', () => {
    expect(() =>
      validateEnv({ ...VALID_ENV, NODE_ENV: 'production', OTP_PROVIDER: 'fake' }),
    ).toThrow('OTP_PROVIDER');
  });
});
