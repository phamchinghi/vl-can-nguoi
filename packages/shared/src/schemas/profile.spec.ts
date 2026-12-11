import { FieldErrorCode } from '../constants/error-codes';
import { LIST_LIMITS } from '../constants/limits';
import { updateProfileSchema } from './profile';

const VALID = {
  displayName: 'Quán Gió Biển',
  areaId: 'area-1',
  interestCategoryIds: [],
  interestAreaIds: [],
};

function firstCode(overrides: Record<string, unknown>): string | undefined {
  const result = updateProfileSchema.safeParse({ ...VALID, ...overrides });
  return result.success ? undefined : result.error.issues[0]?.message;
}

describe('updateProfileSchema (FN-03)', () => {
  it('accepts a minimal profile without optional links', () => {
    expect(updateProfileSchema.safeParse(VALID).success).toBe(true);
  });

  it('AC-01: rejects a Facebook link on another website', () => {
    expect(firstCode({ facebookUrl: 'https://evil.com/quan' })).toBe(
      FieldErrorCode.JobFacebookInvalid,
    );
  });

  it('accepts facebook.com and treats an empty link as none', () => {
    expect(firstCode({ facebookUrl: 'https://facebook.com/quan' })).toBeUndefined();
    expect(firstCode({ facebookUrl: '' })).toBeUndefined();
  });

  it('rejects a Zalo number that is not a phone number', () => {
    expect(firstCode({ zaloPhone: '12' })).toBeDefined();
  });

  it('limits the interest lists', () => {
    const tooManyCategories = Array.from({ length: LIST_LIMITS.maxInterestCategories + 1 }, String);
    const tooManyAreas = Array.from({ length: LIST_LIMITS.maxInterestAreas + 1 }, String);
    expect(firstCode({ interestCategoryIds: tooManyCategories })).toBe(
      FieldErrorCode.InterestCategoriesTooMany,
    );
    expect(firstCode({ interestAreaIds: tooManyAreas })).toBe(FieldErrorCode.InterestAreasTooMany);
  });

  it('rejects a name that is too short', () => {
    expect(firstCode({ displayName: 'A' })).toBe(FieldErrorCode.DisplayNameInvalidLength);
  });
});
