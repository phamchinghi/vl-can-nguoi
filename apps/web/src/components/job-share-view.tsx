import {
  MESSAGES,
  buildShareSummary,
  formatMessage,
  formatPay,
  formatShifts,
  type JobDetail,
} from '@can-nguoi/shared';
import { WEB_COLORS, WEB_FONT, WEB_SIZES } from '@/theme/web-theme';

const styles = {
  page: {
    maxWidth: WEB_SIZES.pageWidth,
    margin: '0 auto',
    padding: WEB_SIZES.pad,
    fontFamily: WEB_FONT,
    color: WEB_COLORS.text,
  },
  card: {
    background: WEB_COLORS.surface,
    border: `1px solid ${WEB_COLORS.border}`,
    borderRadius: WEB_SIZES.radius,
    padding: WEB_SIZES.pad,
    display: 'grid',
    gap: WEB_SIZES.gap,
  },
  pay: { color: WEB_COLORS.accent, fontWeight: 600, fontSize: 20, margin: 0 },
  muted: { color: WEB_COLORS.muted, margin: 0 },
  banner: {
    background: WEB_COLORS.warnBg,
    color: WEB_COLORS.warn,
    borderRadius: WEB_SIZES.radius,
    padding: WEB_SIZES.gap,
  },
  cta: {
    background: WEB_COLORS.accent,
    color: WEB_COLORS.onAccent,
    borderRadius: WEB_SIZES.radius,
    padding: WEB_SIZES.gap,
    textAlign: 'center',
  },
} as const;

export function JobShareView({ job }: { job: JobDetail }) {
  const pay = formatPay({ from: job.payFrom, to: job.payTo, type: job.payType });
  return (
    <main style={styles.page}>
      <article style={styles.card}>
        {job.isRecruiting ? null : <div style={styles.banner}>{MESSAGES.share.webStopped}</div>}
        <h1>{job.title}</h1>
        <p style={styles.muted}>{job.employerName}</p>
        <p style={styles.pay}>{pay}</p>
        <p style={styles.muted}>{buildShareSummary(job)}</p>
        <p style={styles.muted}>{formatShifts(job.shifts)}</p>
        <p style={styles.muted}>{formatMessage(MESSAGES.share.webSlots, { count: job.slots })}</p>
        {job.description ? <p>{job.description}</p> : null}
        {job.isRecruiting ? <div style={styles.cta}>{MESSAGES.share.webOpenInApp}</div> : null}
      </article>
    </main>
  );
}
