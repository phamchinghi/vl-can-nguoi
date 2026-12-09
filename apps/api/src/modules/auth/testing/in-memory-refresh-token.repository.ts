import type { NewRefreshToken, RefreshTokenRecord } from '../account.types';

interface Stored extends NewRefreshToken {
  id: string;
  revoked: boolean;
}

export class InMemoryRefreshTokenRepository {
  private readonly tokens: Stored[] = [];

  async create(token: NewRefreshToken): Promise<void> {
    this.tokens.push({ ...token, id: `rt-${this.tokens.length}`, revoked: false });
  }

  async findActive(tokenHash: string, now: Date): Promise<RefreshTokenRecord | null> {
    const found = this.tokens.find(
      (t) => t.tokenHash === tokenHash && !t.revoked && t.expiresAt > now,
    );
    return found ? { id: found.id, userId: found.userId } : null;
  }

  async revoke(id: string): Promise<boolean> {
    const found = this.tokens.find((t) => t.id === id && !t.revoked);
    if (!found) return false;
    found.revoked = true;
    return true;
  }
}
