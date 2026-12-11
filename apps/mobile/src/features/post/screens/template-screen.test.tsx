import { fireEvent, screen } from '@testing-library/react-native';
import { MESSAGES, UserRole, formatMessage } from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import { createFakeApi, renderWithProviders } from '@/testing/render-with-providers';
import { useSessionStore } from '@/store/session-store';
import { TemplateScreen } from './template-screen';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, replace: jest.fn(), back: jest.fn(), canGoBack: () => true }),
}));

const TEMPLATES = [
  {
    id: 'tpl-1',
    categoryId: 'cat-1',
    name: 'Phục vụ quán',
    hint: 'Bưng bê',
    icon: '☕',
    title: 'Cần phục vụ quán',
    description: 'Bưng bê.',
    shifts: ['morning'],
    payType: 'daily',
  },
];
const MAX_ACTIVE = 10;

function buildApi(canPost: boolean) {
  return createFakeApi({
    [API_PATHS.templates]: TEMPLATES,
    [API_PATHS.categories]: [{ id: 'cat-1', name: 'Quán', icon: '☕' }],
    [API_PATHS.postingSetup]: {
      activeCount: canPost ? 0 : MAX_ACTIVE,
      maxActive: MAX_ACTIVE,
      canPost,
      defaultPhone: '0912345678',
    },
  });
}

describe('Chọn mẫu tin (FN-05 bước 1)', () => {
  beforeEach(() => {
    mockPush.mockClear();
    useSessionStore.setState({
      user: {
        id: 'u1',
        displayName: 'Quán',
        role: UserRole.Employer,
        areaId: 'a1',
        isVerified: false,
      },
    });
  });

  it('chọn mẫu rồi bấm Tiếp tục thì sang biểu mẫu', async () => {
    await renderWithProviders(<TemplateScreen />, buildApi(true));
    await fireEvent.press(await screen.findByText('Phục vụ quán'));
    await fireEvent.press(screen.getByText(MESSAGES.post.next));
    expect(mockPush).toHaveBeenCalledWith('/new-job/form');
  });

  it('A2: đủ 10 tin thì hiện khung báo hạn mức', async () => {
    await renderWithProviders(<TemplateScreen />, buildApi(false));
    const title = formatMessage(MESSAGES.post.limitTitle, { max: MAX_ACTIVE });
    expect(await screen.findByText(title)).toBeTruthy();
  });

  it('người tìm việc không thấy luồng đăng tin', async () => {
    useSessionStore.setState({
      user: { id: 'u2', displayName: 'An', role: UserRole.Seeker, areaId: null, isVerified: false },
    });
    await renderWithProviders(<TemplateScreen />, buildApi(true));
    expect(screen.getByText(MESSAGES.post.employerOnly)).toBeTruthy();
  });
});
