import { useCallback, useState } from 'react';
import { Linking } from 'react-native';
import { MESSAGES, type ContactChannel } from '@can-nguoi/shared';
import { useServices } from '@/providers/services-provider';
import { postContactClick } from '../api/contact-api';

export interface ContactActions {
  openChannel: (channel: ContactChannel, url: string) => Promise<void>;
  openError: string | null;
}

function ignoreFailure(): void {}

// FN-11: mỗi lần bấm một nút thì ghi nhận sự kiện (cho FN-07) rồi mở ứng dụng tương ứng.
export function useContactActions(jobId: string): ContactActions {
  const { api } = useServices();
  const [openError, setOpenError] = useState<string | null>(null);
  const openChannel = useCallback(
    async (channel: ContactChannel, url: string) => {
      setOpenError(null);
      postContactClick(api, jobId, channel).catch(ignoreFailure);
      try {
        await Linking.openURL(url);
      } catch {
        setOpenError(MESSAGES.contact.openFailed);
      }
    },
    [api, jobId],
  );
  return { openChannel, openError };
}
