import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { SPACING } from '@/theme/tokens';
import { useReportDraft } from '../hooks/use-report-draft';
import { useSubmitReport } from '../hooks/use-submit-report';
import { ReportNoteField } from './report-note-field';
import { ReportReasons } from './report-reasons';

interface ReportSheetProps {
  jobId: string;
  isVisible: boolean;
  onClose: () => void;
}

const styles = StyleSheet.create({ content: { gap: SPACING.md } });

function ReportHeader() {
  return (
    <>
      <AppText variant="cardTitle">{MESSAGES.report.title}</AppText>
      <AppText variant="caption" tone="muted">
        {MESSAGES.report.anonymousHint}
      </AppText>
    </>
  );
}

// FN-15: chọn lý do, ghi chú (bắt buộc nếu chọn Khác), rồi gửi.
export function ReportSheet({ jobId, isVisible, onClose }: ReportSheetProps) {
  const draft = useReportDraft();
  const { submit, isBusy } = useSubmitReport(jobId, onClose);
  const { input } = draft;
  return (
    <BottomSheet isVisible={isVisible} onClose={onClose}>
      <View style={styles.content}>
        <ReportHeader />
        <ReportReasons selected={draft.reason} onSelect={draft.setReason} />
        <ReportNoteField reason={draft.reason} note={draft.note} onChange={draft.setNote} />
        <Button
          label={MESSAGES.report.send}
          disabled={!input || isBusy}
          onPress={() => input && submit(input)}
        />
      </View>
    </BottomSheet>
  );
}
