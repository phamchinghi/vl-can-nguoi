import { LIST_LIMITS, UserRole, type ProfileView } from '@can-nguoi/shared';
import { toFormValues, toggleId } from './profile-form';

const PROFILE: ProfileView = {
  phone: '0912345678',
  displayName: 'Quán Gió Biển',
  role: UserRole.Employer,
  areaId: null,
  zaloPhone: null,
  facebookUrl: null,
  interestCategoryIds: ['c1'],
  interestAreaIds: [],
  activeJobCount: 0,
};

describe('profile-form', () => {
  it('turns empty optional fields into empty text', () => {
    const values = toFormValues(PROFILE);
    expect(values.zaloPhone).toBe('');
    expect(values.areaId).toBe('');
    expect(values.interestCategoryIds).toEqual(['c1']);
  });

  it('adds and removes an id', () => {
    expect(toggleId(['a'], 'b', LIST_LIMITS.maxInterestAreas)).toEqual(['a', 'b']);
    expect(toggleId(['a', 'b'], 'a', LIST_LIMITS.maxInterestAreas)).toEqual(['b']);
  });

  it('does not add past the limit', () => {
    const full = Array.from({ length: LIST_LIMITS.maxInterestAreas }, String);
    expect(toggleId(full, 'x', LIST_LIMITS.maxInterestAreas)).toEqual(full);
  });
});
