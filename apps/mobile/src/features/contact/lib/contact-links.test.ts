import { ContactChannel } from '@can-nguoi/shared';
import { ZALO_BASE_URL } from '@/constants/api';
import { buildContactLinks } from './contact-links';

const PHONE = '0912345678';
const FACEBOOK = 'https://facebook.com/dam.tom';

describe('buildContactLinks', () => {
  it('builds tel, Zalo and Facebook links from a full contact', () => {
    const links = buildContactLinks({ phone: PHONE, zaloPhone: PHONE, facebookUrl: FACEBOOK });
    expect(links).toEqual({
      [ContactChannel.Call]: `tel:${PHONE}`,
      [ContactChannel.Zalo]: `${ZALO_BASE_URL}${PHONE}`,
      [ContactChannel.Facebook]: FACEBOOK,
    });
  });

  it('A4: leaves out channels the employer did not provide', () => {
    const links = buildContactLinks({ phone: PHONE, zaloPhone: null, facebookUrl: null });
    expect(Object.keys(links)).toEqual([ContactChannel.Call]);
  });

  it('normalizes a +84 Zalo number', () => {
    const links = buildContactLinks({
      phone: null,
      zaloPhone: '+84 912 345 678',
      facebookUrl: null,
    });
    expect(links[ContactChannel.Zalo]).toBe(`${ZALO_BASE_URL}${PHONE}`);
  });

  it('refuses a Facebook link that is not https', () => {
    const links = buildContactLinks({ phone: null, zaloPhone: null, facebookUrl: 'javascript:1' });
    expect(links[ContactChannel.Facebook]).toBeUndefined();
  });
});
