import { SHARE_LINK } from '../constants/limits';
import { buildJobSlug, buildShareUrl, parseJobId, slugifyTitle } from './job-slug';

const ID = '0ad0cae2-4474-48b6-b36a-afe8cbe6dbd0';

describe('job slug', () => {
  it('removes accents and turns đ into d', () => {
    expect(slugifyTitle('Cần 3 người thu hoạch tôm, đầm Út Hiền!')).toBe(
      'can-3-nguoi-thu-hoach-tom-dam-ut-hien',
    );
  });

  it('keeps the slug title within the limit', () => {
    expect(slugifyTitle('a'.repeat(200))).toHaveLength(SHARE_LINK.slugTitleMaxLength);
  });

  it('puts the id first and recovers it even if the title part is wrong', () => {
    const slug = buildJobSlug(ID, 'Phục vụ quán');
    expect(slug).toBe(`${ID}-phuc-vu-quan`);
    expect(parseJobId(slug)).toBe(ID);
    expect(parseJobId(`${ID}-tieu-de-sai`)).toBe(ID);
  });

  it('returns null when the slug has no id', () => {
    expect(parseJobId('khong-co-ma')).toBeNull();
  });

  it('builds the share url under /viec without a double slash', () => {
    expect(buildShareUrl('https://cannguoi.vn/', ID, 'Phục vụ')).toBe(
      `https://cannguoi.vn${SHARE_LINK.pathPrefix}/${ID}-phuc-vu`,
    );
  });
});
