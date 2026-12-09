import { ContactChannel, normalizePhone, type JobContact } from '@can-nguoi/shared';
import { SECURE_URL_PREFIX, TEL_SCHEME, ZALO_BASE_URL } from '@/constants/api';

export type ContactLinks = Partial<Record<ContactChannel, string>>;

// Chỉ mở liên kết https để liên hệ do người tuyển nhập không dẫn sang giao thức lạ.
function isSecureUrl(url: string | null): url is string {
  return !!url && url.toLowerCase().startsWith(SECURE_URL_PREFIX);
}

function buildPhoneLinks(contact: JobContact): ContactLinks {
  const links: ContactLinks = {};
  if (contact.phone) links[ContactChannel.Call] = `${TEL_SCHEME}${normalizePhone(contact.phone)}`;
  if (contact.zaloPhone)
    links[ContactChannel.Zalo] = `${ZALO_BASE_URL}${normalizePhone(contact.zaloPhone)}`;
  return links;
}

// FN-11 A4: kênh không có thì không có liên kết, màn hình không hiện nút.
export function buildContactLinks(contact: JobContact): ContactLinks {
  const links = buildPhoneLinks(contact);
  if (isSecureUrl(contact.facebookUrl)) links[ContactChannel.Facebook] = contact.facebookUrl;
  return links;
}
