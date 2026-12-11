import { Share } from 'react-native';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import { createFakeApi, renderWithProviders } from '@/testing/render-with-providers';
import { ShareJobButton } from './share-job-button';

const JOB_ID = 'job-1';
const SHARE_MESSAGE =
  'Phục vụ quán\nLương 200.000 đ/ngày · Ca Sáng · Khu vực Bình Thới\nhttps://x.vn/viec/job-1';

describe('ShareJobButton (FN-12)', () => {
  afterEach(() => jest.restoreAllMocks());

  it('requests the link from the API and opens the system share sheet with it', async () => {
    const share = jest
      .spyOn(Share, 'share')
      .mockResolvedValue({ action: Share.sharedAction, activityType: undefined });
    const api = createFakeApi({
      [API_PATHS.jobShares(JOB_ID)]: { url: 'https://x.vn/viec/job-1', message: SHARE_MESSAGE },
    });
    await renderWithProviders(<ShareJobButton jobId={JOB_ID} />, api);

    await fireEvent.press(screen.getByText(MESSAGES.share.button));

    await waitFor(() => expect(share).toHaveBeenCalledWith({ message: SHARE_MESSAGE }));
    expect(api.post).toHaveBeenCalledWith(API_PATHS.jobShares(JOB_ID), {});
  });

  it('shows an error when the link cannot be created', async () => {
    const share = jest.spyOn(Share, 'share');
    const api = createFakeApi();
    (api.post as jest.Mock).mockRejectedValue(new Error('down'));
    await renderWithProviders(<ShareJobButton jobId={JOB_ID} />, api);

    await fireEvent.press(screen.getByText(MESSAGES.share.button));

    expect(await screen.findByText(MESSAGES.share.shareFailed)).toBeTruthy();
    expect(share).not.toHaveBeenCalled();
  });
});
