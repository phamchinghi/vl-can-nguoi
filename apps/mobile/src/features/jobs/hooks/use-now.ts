import { useCallback, useEffect, useState } from 'react';
import { TIME } from '@can-nguoi/shared';

const REFRESH_MILLIS = TIME.secondsPerMinute * TIME.millisPerSecond;

// "2 giờ trước" tự cập nhật mỗi phút mà không cần tải lại danh sách.
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  const tick = useCallback(() => setNow(new Date()), []);
  useEffect(() => {
    const timer = setInterval(tick, REFRESH_MILLIS);
    return () => clearInterval(timer);
  }, [tick]);
  return now;
}
