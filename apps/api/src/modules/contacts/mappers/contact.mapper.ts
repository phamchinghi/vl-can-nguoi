import type { JobContact } from '@can-nguoi/shared';
import type { ContactTarget } from '../contact.types';

export function toJobContact(target: ContactTarget): JobContact {
  return {
    phone: target.phone,
    zaloPhone: target.zaloPhone,
    facebookUrl: target.facebookUrl,
  };
}
