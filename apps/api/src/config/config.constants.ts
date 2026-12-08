export const DEFAULT_PORT = 3333;
export const MIN_SECRET_LENGTH = 32;
export const OTP_PROVIDERS = ['fake', 'sms'] as const;
export const NODE_ENVIRONMENTS = ['development', 'test', 'production'] as const;
export const ENV_TOKEN = Symbol('ENV');
