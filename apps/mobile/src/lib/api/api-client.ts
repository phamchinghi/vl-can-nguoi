import { ErrorCode, MESSAGES } from '@can-nguoi/shared';
import { HTTP_HEADERS } from '@/constants/api';
import { ApiError, type ApiFieldError } from './api-error';

export interface ApiClient {
  get<T>(path: string): Promise<T>;
  post<T>(path: string, body: unknown): Promise<T>;
}

interface ErrorBody {
  code?: ErrorCode;
  message?: string;
  details?: ApiFieldError[];
}

const HTTP_OK_MAX = 299;
const NETWORK_STATUS = 0;

export class HttpApiClient implements ApiClient {
  constructor(
    private readonly baseUrl: string,
    private readonly fetchFn: typeof fetch = fetch,
  ) {}

  get<T>(path: string): Promise<T> {
    return this.request<T>(path, { method: 'GET' });
  }

  post<T>(path: string, body: unknown): Promise<T> {
    const headers = { [HTTP_HEADERS.contentType]: HTTP_HEADERS.json };
    return this.request<T>(path, { method: 'POST', headers, body: JSON.stringify(body) });
  }

  private async request<T>(path: string, init: RequestInit): Promise<T> {
    const response = await this.send(path, init);
    const payload: unknown = await response.json().catch(() => ({}));
    if (response.status > HTTP_OK_MAX) throw this.toError(response.status, payload as ErrorBody);
    return payload as T;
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
