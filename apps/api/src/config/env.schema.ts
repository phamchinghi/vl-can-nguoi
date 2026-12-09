import { z } from 'zod';
import {
  DEFAULT_PORT,
  MIN_SECRET_LENGTH,
  NODE_ENVIRONMENTS,
  OTP_PROVIDERS,
} from './config.constants';

const secretSchema = z.string().min(MIN_SECRET_LENGTH);

export const envSchema = z
  .object({
    NODE_ENV: z.enum(NODE_ENVIRONMENTS).default('development'),
    PORT: z.coerce.number().int().positive().default(DEFAULT_PORT),
    DATABASE_URL: z.string().min(1),
    REDIS_URL: z.string().min(1),
    JWT_ACCESS_SECRET: secretSchema,
    JWT_REFRESH_SECRET: secretSchema,
    OTP_PROVIDER: z.enum(OTP_PROVIDERS).default('fake'),
    S3_ENDPOINT: z.string().min(1),
    S3_REGION: z.string().min(1),
    S3_BUCKET: z.string().min(1),
    S3_ACCESS_KEY: z.string().min(1),
    S3_SECRET_KEY: z.string().min(1),
    PUBLIC_WEB_URL: z.string().url(),
    SENTRY_DSN: z.string().optional(),
  })
  .refine((env) => !(env.NODE_ENV === 'production' && env.OTP_PROVIDER === 'fake'), {
    path: ['OTP_PROVIDER'],
  });

export type Env = z.infer<typeof envSchema>;

// Dừng ngay lúc khởi động nếu thiếu hoặc sai cấu hình môi trường.
export function validateEnv(raw: NodeJS.ProcessEnv): Env {
  const result = envSchema.safeParse(raw);
  if (!result.success) {
    const fields = result.error.issues.map((issue) => issue.path.join('.')).join(', ');
    throw new Error(`Cấu hình môi trường không hợp lệ: ${fields}`);
  }
  return result.data;
}
