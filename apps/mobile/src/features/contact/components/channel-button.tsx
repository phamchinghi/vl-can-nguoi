import { type ContactChannel } from '@can-nguoi/shared';
import { Button, type ButtonVariant } from '@/components/button';
import type { StyleProp, ViewStyle } from 'react-native';

interface ChannelButtonProps {
  channel: ContactChannel;
  url: string | undefined;
  label: string;
  variant?: ButtonVariant;
  style?: StyleProp<ViewStyle>;
  onOpen: (channel: ContactChannel, url: string) => Promise<void>;
}

// FN-11 A4: không có liên kết thì không hiện nút.
export function ChannelButton({ channel, url, label, variant, style, onOpen }: ChannelButtonProps) {
  if (!url) return null;
  return (
    <Button
      label={label}
      variant={variant}
      style={style}
      onPress={() => void onOpen(channel, url)}
    />
  );
}
