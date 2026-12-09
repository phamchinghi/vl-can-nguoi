import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
import { AccountStatus, ErrorCode } from '@can-nguoi/shared';
import { AppError } from '../../../common/errors/app-error';
import type { AccountRecord } from '../account.types';
import { TokenSigner } from '../ports/token-signer';
import { UserRepository } from '../user.repository';
import type { ViewerRequest } from './viewer';

const BEARER_PREFIX = 'Bearer ';

function readBearer(header: string | undefined): string {
  if (!header?.startsWith(BEARER_PREFIX)) throw new AppError(ErrorCode.Unauthorized);
  return header.slice(BEARER_PREFIX.length);
}

// FN-11 A2: tài khoản bị khóa giữa chừng thì bị từ chối ngay ở máy chủ.
function assertUsable(account: AccountRecord | null): AccountRecord {
  if (!account || account.status === AccountStatus.Deleted)
    throw new AppError(ErrorCode.Unauthorized);
  if (account.status === AccountStatus.Locked)
    throw new AppError(ErrorCode.AccountLocked, { params: { reason: account.lockReason ?? '' } });
  return account;
}

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(
    private readonly signer: TokenSigner,
    private readonly users: UserRepository,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<ViewerRequest>();
    const claims = this.signer.readAccess(readBearer(request.headers.authorization));
    const account = assertUsable(await this.users.findById(claims.userId));
    request.viewer = { userId: account.id, role: account.role };
    return true;
  }
}
