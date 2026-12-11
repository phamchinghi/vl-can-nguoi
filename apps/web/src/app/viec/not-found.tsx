import { MESSAGES } from '@can-nguoi/shared';
import { WEB_COLORS, WEB_FONT, WEB_SIZES } from '@/theme/web-theme';

const page = {
  maxWidth: WEB_SIZES.pageWidth,
  margin: '0 auto',
  padding: WEB_SIZES.pad,
  fontFamily: WEB_FONT,
  color: WEB_COLORS.text,
} as const;

export default function JobNotFound() {
  return (
    <main style={page}>
      <h1>{MESSAGES.share.webNotFound}</h1>
      <p>{MESSAGES.job.removedHint}</p>
    </main>
  );
}
