import { MESSAGES } from '@can-nguoi/shared';
import { PlaceholderScreen } from '@/components/placeholder-screen';

export default function Screen() {
  return <PlaceholderScreen title={MESSAGES.tabs.home} hint={MESSAGES.common.appTagline} />;
}
