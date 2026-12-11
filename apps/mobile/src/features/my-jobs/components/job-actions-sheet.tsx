import { Pressable, StyleSheet, View } from 'react-native';
import { JobAction, MESSAGES, type EmployerJobSummary } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { BORDER_WIDTH, COLORS, HIT_SLOP_MIN, SPACING } from '@/theme/tokens';

interface JobActionsSheetProps {
  job: EmployerJobSummary | null;
  onChoose: (action: JobAction) => void;
  onClose: () => void;
}

const styles = StyleSheet.create({
  list: { gap: SPACING.xs },
  row: {
    minHeight: HIT_SLOP_MIN,
    justifyContent: 'center',
    borderBottomWidth: BORDER_WIDTH,
    borderBottomColor: COLORS.border,
  },
});

interface ActionRowProps {
  action: JobAction;
  onChoose: (action: JobAction) => void;
}

function ActionRow({ action, onChoose }: ActionRowProps) {
  return (
    <Pressable accessibilityRole="button" style={styles.row} onPress={() => onChoose(action)}>
      <AppText tone={action === JobAction.Delete ? 'urgent' : 'default'}>
        {MESSAGES.myJobs.actions[action]}
      </AppText>
    </Pressable>
  );
}

// Thao tác hiện ra do máy chủ quyết định theo trạng thái; app không tự suy ra (quy tắc 3.1.2).
export function JobActionsSheet({ job, onChoose, onClose }: JobActionsSheetProps) {
  return (
    <BottomSheet isVisible={job !== null} onClose={onClose}>
      <View style={styles.list}>
        <AppText variant="cardTitle">{job?.title}</AppText>
        {job?.actions.map((action) => (
          <ActionRow key={action} action={action} onChoose={onChoose} />
        ))}
      </View>
    </BottomSheet>
  );
}
