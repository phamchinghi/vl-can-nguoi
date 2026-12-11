import { FieldErrorCode, type UpdateProfileInput } from '@can-nguoi/shared';
import { profileResolver } from './profile-resolver';

const VALID: UpdateProfileInput = {
  displayName: 'Quán Gió Biển',
  areaId: 'area-1',
  zaloPhone: '',
  facebookUrl: '',
  interestCategoryIds: [],
  interestAreaIds: [],
};
const OPTIONS = { fields: {}, shouldUseNativeValidation: false } as never;

describe('profileResolver', () => {
  it('accepts empty optional links', async () => {
    const result = await profileResolver(VALID, undefined, OPTIONS);
    expect(result.errors).toEqual({});
  });

  it('AC-01: reports a non-Facebook link under the Facebook field', async () => {
    const values = { ...VALID, facebookUrl: 'https://evil.com/x' };
    const result = await profileResolver(values, undefined, OPTIONS);
    expect(result.errors.facebookUrl?.message).toBe(FieldErrorCode.JobFacebookInvalid);
  });
});
