import { render } from '@testing-library/react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { SKELETON_CARD_COUNT } from '@/constants/skeleton';
import { SkeletonJobList } from './skeleton-job-list';

describe('SkeletonJobList', () => {
  it('is announced as loading and shows placeholder cards instead of text', async () => {
    const { getByLabelText, queryByText } = await render(<SkeletonJobList />);
    const list = getByLabelText(MESSAGES.common.loading);
    expect(list.children).toHaveLength(SKELETON_CARD_COUNT);
    expect(queryByText(MESSAGES.common.loading)).toBeNull();
  });
});
