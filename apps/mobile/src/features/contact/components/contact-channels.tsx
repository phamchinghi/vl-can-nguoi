import { StyleSheet, View } from 'react-native';
import { ContactChannel, MESSAGES } from '@can-nguoi/shared';
import type { ButtonVariant } from '@/components/button';
import { SPACING } from '@/theme/tokens';
import type { ContactLinks } from '../lib/contact-links';
import { ChannelButton } from './channel-button';

interface ContactChannelsProps {
  links: ContactLinks;
  onOpen: (channel: ContactChannel, url: string) => Promise<void>;
}

interface ChannelSpec {
  channel: ContactChannel;
  label: string;
  variant: ButtonVariant;
}

const CALL: ChannelSpec = {
  channel: ContactChannel.Call,
  label: MESSAGES.contact.call,
  variant: 'primary',
};
const MESSAGING: readonly ChannelSpec[] = [
  { channel: ContactChannel.Zalo, label: MESSAGES.contact.messageZalo, variant: 'zalo' },
  {
    channel: ContactChannel.Facebook,
    label: MESSAGES.contact.messageFacebook,
    variant: 'facebook',
  },
];

const styles = StyleSheet.create({
  box: { gap: SPACING.md },
  row: { flexDirection: 'row', gap: SPACING.sm },
  cell: { flex: 1 },
});

function renderButton({ channel, label, variant }: ChannelSpec, props: ContactChannelsProps) {
  return (
    <ChannelButton
      key={channel}
      channel={channel}
      url={props.links[channel]}
      label={label}
      variant={variant}
      style={channel === ContactChannel.Call ? undefined : styles.cell}
      onOpen={props.onOpen}
    />
  );
}

export function ContactChannels(props: ContactChannelsProps) {
  return (
    <View style={styles.box}>
      {renderButton(CALL, props)}
      <View style={styles.row}>{MESSAGING.map((spec) => renderButton(spec, props))}</View>
    </View>
  );
}
