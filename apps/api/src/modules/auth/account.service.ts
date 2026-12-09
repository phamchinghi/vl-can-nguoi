import { Injectable } from '@nestjs/common';
import { ErrorCode, LEGAL, type RegisterInput } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { AppError } from '../../common/errors/app-error';
import { AreaRepository } from '../catalog/area.repository';
import type { AccountRecord } from './account.types';
import { UserRepository } from './user.repository';

@Injectable()
export class AccountService {
  constructor(
    private readonly users: UserRepository,
    private readonly areas: AreaRepository,
    private readonly clock: Clock,
  ) {}

  async create(phone: string, input: RegisterInput): Promise<AccountRecord> {
    await this.assertAreaExists(input.areaId);
    if (await this.users.findByPhone(phone)) throw new AppError(ErrorCode.Unauthorized);
    return this.users.create({
      phone,
      role: input.role,
      displayName: input.displayName,
      areaId: input.areaId,
      termsAcceptedAt: this.clock.now(),
      termsVersion: LEGAL.termsVersion,
    });
  }

  private async assertAreaExists(areaId: string): Promise<void> {
    if (await this.areas.existsVisible(areaId)) return;
    throw new AppError(ErrorCode.ValidationFailed, {
      details: [{ field: 'areaId', code: ErrorCode.NotFound }],
    });
  }
}
