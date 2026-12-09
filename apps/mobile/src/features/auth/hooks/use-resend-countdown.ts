import { useCallback, useEffect, useState } from 'react';
import { TIME } from '@can-nguoi/shared';

export function computeRemainingSeconds(deadlineMs: number, nowMs: number): number {
  return Math.max(0, Math.ceil((deadlineMs - nowMs) / TIME.millisPerSecond));
}

function startTicker(onTick: (nowMs: number) => void): () => void {
  const timer = setInterval(() => onTick(Date.now()), TIME.millisPerSecond);
  return () => clearInterval(timer);
}

export function useResendCountdown(seconds: number): { remaining: number; restart: () => void } {
  const [deadline, setDeadline] = useState(() => Date.now() + seconds * TIME.millisPerSecond);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => startTicker(setNow), []);
  const restart = useCallback(() => {
    setDeadline(Date.now() + seconds * TIME.millisPerSecond);
    setNow(Date.now());
  }, [seconds]);
  return { remaining: computeRemainingSeconds(deadline, now), restart };
}
