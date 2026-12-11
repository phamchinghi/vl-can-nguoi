import { ErrorCode, MESSAGES } from '@can-nguoi/shared';
import { BEARER_PREFIX, HTTP_HEADERS, UNAUTHORIZED_STATUS } from '@/constants/api';
import { ApiError, type ApiFieldError } from './api-error';
import type { AuthSource } from './auth-source';

export interface RequestOptions {
  // true: gắn access token, tự đổi token một lần nếu máy chủ trả 401.
  authenticated?: boolean;
}

export interface ApiClient {
  get<T>(path: string, options?: RequestOptions): Promise<T>;
  post<T>(path: string, body: unknown, options?: RequestOptions): Promise<T>;
  put<T>(path: string, body: unknown, options?: RequestOptions): Promise<T>;
  delete<T>(path: string, options?: RequestOptions): Promise<T>;
}

interface ErrorBody {
  code?: ErrorCode;
  message?: string;
  details?: ApiFieldError[];
}

const HTTP_OK_MAX = 299;
const NETWORK_STATUS = 0;

function jsonInit(method: string, body: unknown): RequestInit {
  const headers = { [HTTP_HEADERS.contentType]: HTTP_HEADERS.json };
  return { method, headers, body: JSON.stringify(body) };
}

export class HttpApiClient implements ApiClient {
  constructor(
    private readonly baseUrl: string,
    private readonly fetchFn: typeof fetch = fetch,
    private readonly auth: AuthSource | null = null,
  ) {}

  get<T>(path: string, options: RequestOptions = {}): Promise<T> {
    return this.request<T>(path, { method: 'GET' }, options);
  }

  post<T>(path: string, body: unknown, options: RequestOptions = {}): Promise<T> {
    return this.request<T>(path, jsonInit('POST', body), options);
  }

  put<T>(path: string, body: unknown, options: RequestOptions = {}): Promise<T> {
    return this.request<T>(path, jsonInit('PUT', body), options);
  }

  delete<T>(path: string, options: RequestOptions = {}): Promise<T> {
    return this.request<T>(path, { method: 'DELETE' }, options);
  }

  private async request<T>(path: string, init: RequestInit, options: RequestOptions): Promise<T> {
    const response = await this.sendWithAuth(path, init, options);
    const payload: unknown = await response.json().catch(() => ({}));
    if (response.status > HTTP_OK_MAX) throw this.toError(response.status, payload as ErrorBody);
    return payload as T;
  }

  private async sendWithAuth(
    path: string,
    init: RequestInit,
    options: RequestOptions,
  ): Promise<Response> {
    if (!options.authenticated || !this.auth) return this.send(path, init);
    const first = await this.send(path, withToken(init, await this.auth.getAccessToken()));
    if (first.status !== UNAUTHORIZED_STATUS) return first;
    const renewed = await this.auth.refreshAccessToken();
    return renewed ? this.send(path, withToken(init, renewed)) : first;
  }

  private async send(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.fetchFn(`${this.baseUrl}${path}`, init);
    } catch {
      throw new ApiError(ErrorCode.Internal, MESSAGES.common.offline, { status: NETWORK_STATUS });
    }
  }

  private toError(status: number, body: ErrorBody): ApiError {
    const code = body.code ?? ErrorCode.Internal;
    const message = body.message ?? MESSAGES.common.genericError;
    return new ApiError(code, message, { status, details: body.details });
  }
}

function withToken(init: RequestInit, token: string | null): RequestInit {
  if (!token) return init;
  const headers = { ...(init.headers as Record<string, string>) };
  headers[HTTP_HEADERS.authorization] = `${BEARER_PREFIX}${token}`;
  return { ...init, headers };
}
