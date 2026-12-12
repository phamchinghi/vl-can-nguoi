import { StyleSheet, View } from 'react-native';
import { MESSAGES, type ModerationReportView } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { SPACING } from '@/theme/tokens';

const styles = StyleSheet.create({ list: { gap: SPACING.sm } });

export function ReviewReports({ reports }: { reports: ModerationReportView[] }) {
  if (reports.length === 0) return null;
  return (
    <View style={styles.list}>
      <AppText variant="cardTitle">{MESSAGES.moderation.reportsTitle}</AppText>
      {reports.map((report) => (
        <AppText key={report.createdAt} variant="caption" tone="muted">
          {MESSAGES.labels.reportReason[report.reason]}
          {report.note ? `: ${report.note}` : ''}
        </AppText>
      ))}
    </View>
  );
}
