import { useCallback } from 'react';
import { useOpenPostFlow } from '@/lib/navigation/use-open-post-flow';

interface TabPressEvent {
  preventDefault: () => void;
}

// Tab Đăng tin không có màn riêng: bấm là mở luồng toàn màn hình.
export function usePostTabListeners() {
  const open = useOpenPostFlow();
  const onTabPress = useCallback(
    (event: TabPressEvent) => {
      event.preventDefault();
      open();
    },
    [open],
  );
  return { tabPress: onTabPress };
}
