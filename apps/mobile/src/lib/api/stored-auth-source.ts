import type { AuthTokens } from '@can-nguoi/shared';
import type { SessionStorage } from '@/lib/storage/session-storage';
import type { AuthSource } from './auth-source';

export type RequestRefresh = (refreshToken: string) => Promise<AuthTokens>;

export class StoredAuthSource implements AuthSource {
  private inflight: Promise<string | null> | null = null;

  constructor(
    private readonly storage: SessionStorage,
    private readonly requestRefresh: RequestRefresh,
  ) {}

  async getAccessToken(): Promise<string | null> {
    const session = await this.storage.load();
    return session?.tokens.accessToken ?? null;
  }

  // Refresh token xoay vòng nên các yêu cầu đồng thời phải dùng chung một lần đổi.
  refreshAccessToken(): Promise<string | null> {
    this.inflight ??= this.refresh().finally(this.clearInflight);
    return this.inflight;
  }

  private readonly clearInflight = (): void => {
    this.inflight = null;
  };

  private async refresh(): Promise<string | null> {
    const session = await this.storage.load();
    if (!session) return null;
    try {
      const tokens = await this.requestRefresh(session.tokens.refreshToken);
      await this.storage.save({ ...session, tokens });
      return tokens.accessToken;
    } catch {
      return null;
    }
  }
}
