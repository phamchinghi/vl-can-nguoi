import { withSavedState } from './saved-ids-cache';

describe('withSavedState', () => {
  it('adds a job once and removes it again', () => {
    const saved = withSavedState({ ids: ['a'] }, 'b', true);
    expect(saved.ids).toEqual(['a', 'b']);
    expect(withSavedState(saved, 'b', true).ids).toEqual(['a', 'b']);
    expect(withSavedState(saved, 'a', false).ids).toEqual(['b']);
  });

  it('starts from an empty list', () => {
    expect(withSavedState(undefined, 'a', true).ids).toEqual(['a']);
  });
});
