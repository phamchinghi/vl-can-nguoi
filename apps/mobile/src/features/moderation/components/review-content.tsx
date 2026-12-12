import { StyleSheet, View } from 'react-native';
import { MESSAGES, formatMessage, type ModerationDetail } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Banner } from '@/components/banner';
import { SPACING } from '@/theme/tokens';
import { HighlightedText } from './highlighted-text';
import { ReviewReports } from './review-reports';

const styles = StyleSheet.create({ block: { gap: SPACING.lg } });

function ownerText(detail: ModerationDetail): string {
  const { name, phone, violations } = detail.owner;
  const count = formatMessage(MESSAGES.moderation.ownerViolations, { count: violations });
  return `${name} · ${phone} · ${count}`;
}

// FN-16: nội dung tin (từ khóa bị bắt tô sáng), báo cáo và thông tin người đăng.
export function ReviewContent({ detail }: { detail: ModerationDetail }) {
  const keywords = detail.matchedKeywords;
  return (
    <View style={styles.block}>
      <AppText variant="screenTitle">{detail.title}</AppText>
      <AppText variant="caption" tone="muted">
        {ownerText(detail)}
      </AppText>
      {detail.suggestLockOwner ? <Banner text={MESSAGES.moderation.suggestLock} /> : null}
      <AppText variant="cardTitle">{MESSAGES.moderation.contentTitle}</AppText>
      <HighlightedText text={detail.description ?? ''} keywords={keywords} />
      <ReviewReports reports={detail.reports} />
    </View>
  );
}
