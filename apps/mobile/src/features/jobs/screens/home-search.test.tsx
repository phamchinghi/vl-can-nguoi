import { fireEvent, screen } from '@testing-library/react-native';
import { MESSAGES, PayType, formatMessage, type JobListPage } from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import { resetSearchState } from '@/features/search';
import { createFakeApi, renderWithProviders } from '@/testing/render-with-providers';
import { HomeScreen } from './home-screen';

jest.mock('expo-router', () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), setParams: jest.fn() }),
  usePathname: () => '/',
  useLocalSearchParams: () => ({}),
}));

const CATEGORY = { id: 'cat-1', icon: '☕', name: 'Phụ quán' };
const EMPTY_PAGE: JobListPage = { items: [], total: 0, page: 1, hasMore: false };
const BASE_URL = `${API_PATHS.jobs}?page=1`;
const FILTERED_URL = `${BASE_URL}&categoryIds=${CATEGORY.id}`;
const CATEGORY_LABEL = `${CATEGORY.icon} ${CATEGORY.name}`;

function buildApi(filteredPage: JobListPage) {
  return createFakeApi({
    [BASE_URL]: { ...EMPTY_PAGE, total: 5 },
    [FILTERED_URL]: filteredPage,
    [API_PATHS.categories]: [CATEGORY],
    [API_PATHS.areas]: [],
  });
}

beforeEach(resetSearchState);

describe('HomeScreen tìm kiếm (FN-09)', () => {
  it('bấm chip ngành thì gọi API với điều kiện ngành và hiện chip điều kiện', async () => {
    const api = buildApi(EMPTY_PAGE);
    await renderWithProviders(<HomeScreen />, api);

    fireEvent.press(await screen.findByText(CATEGORY_LABEL));

    expect(await screen.findByText(MESSAGES.search.noResults)).toBeTruthy();
    expect(api.get).toHaveBeenCalledWith(FILTERED_URL);
    expect(
      screen.getByLabelText(
        formatMessage(MESSAGES.search.removeCondition, { name: CATEGORY.name }),
      ),
    ).toBeTruthy();
  });

  it('A1: không có kết quả thì gợi ý bỏ bớt bộ lọc và bỏ được điều kiện', async () => {
    const api = buildApi(EMPTY_PAGE);
    await renderWithProviders(<HomeScreen />, api);
    fireEvent.press(await screen.findByText(CATEGORY_LABEL));

    fireEvent.press(await screen.findByText(MESSAGES.search.removeNarrowest));

    expect(
      await screen.findByText(formatMessage(MESSAGES.job.openCount, { count: 5 })),
    ).toBeTruthy();
  });

  it('nút Xóa lọc bỏ mọi điều kiện đang bật', async () => {
    const api = buildApi(EMPTY_PAGE);
    await renderWithProviders(<HomeScreen />, api);
    fireEvent.press(await screen.findByText(CATEGORY_LABEL));

    fireEvent.press(await screen.findByText(MESSAGES.search.clearAll));

    expect(
      await screen.findByText(formatMessage(MESSAGES.job.openCount, { count: 5 })),
    ).toBeTruthy();
  });
});

describe('PayType dùng trong bộ lọc', () => {
  it('có đủ hình thức lương để chọn', () => {
    expect(Object.values(PayType)).toHaveLength(4);
  });
});
