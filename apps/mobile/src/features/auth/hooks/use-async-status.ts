import { useCallback, useState } from 'react';

export interface AsyncStatus {
  isBusy: boolean;
  errorText: string | null;
  setErrorText: (message: string | null) => void;
  track: (task: Promise<void>) => Promise<void>;
}

// Theo dõi một thao tác bất đồng bộ: đang chạy hay không và thông báo lỗi hiện dưới ô nhập.
export function useAsyncStatus(): AsyncStatus {
  const [isBusy, setIsBusy] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const track = useCallback(async (task: Promise<void>) => {
    setIsBusy(true);
    try {
      await task;
    } finally {
      setIsBusy(false);
    }
  }, []);
  return { isBusy, errorText, setErrorText, track };
}
