import { createHmac } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { AppConfigService } from '../../../config/app-config.service';
import { Hasher } from '../ports/hasher';

// Băm OTP và refresh token bằng HMAC để lộ CSDL/Redis cũng không suy ra được giá trị gốc.
@Injectable()
export class HmacHasher extends Hasher {
  constructor(private readonly config: AppConfigService) {
    super();
  }

  hash(value: string): string {
    return createHmac('sha256', this.config.get('JWT_REFRESH_SECRET')).update(value).digest('hex');
  }
}
