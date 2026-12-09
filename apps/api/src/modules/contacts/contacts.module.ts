import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { ContactController } from './contact.controller';
import { ContactEventRepository } from './contact-event.repository';
import { ContactRepository } from './contact.repository';
import { ContactService } from './contact.service';
import { ContactTargetService } from './contact-target.service';
import { ContactThrottle } from './contact-throttle.service';
import { CONTACT_EVENT_STORE, CONTACT_RATE_STORE, CONTACT_SOURCE } from './contact.tokens';
import { RedisContactRateStore } from './redis-contact-rate.store';

@Module({
  imports: [AuthModule],
  controllers: [ContactController],
  providers: [
    ContactService,
    ContactTargetService,
    ContactThrottle,
    { provide: CONTACT_SOURCE, useClass: ContactRepository },
    { provide: CONTACT_EVENT_STORE, useClass: ContactEventRepository },
    { provide: CONTACT_RATE_STORE, useClass: RedisContactRateStore },
  ],
})
export class ContactsModule {}
