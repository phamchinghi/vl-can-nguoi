import { StyleSheet, View } from 'react-native';
import { MESSAGES, formatMessage } from '@can-nguoi/shared';
import { Banner } from '@/components/banner';
import { Button } from '@/components/button';
import { useContactAdmin } from '@/features/auth';
import { SPACING } from '@/theme/tokens';

interface HiddenJobNoticeProps {
  reason: string | null;
  onDelete: () => void;
}

const styles = StyleSheet.create({
  block: { gap: SPACING.md },
  buttons: { flexDirection: 'row', gap: SPACING.md },
  button: { flex: 1 },
});

// A4: tin bị ẩn chỉ xem lý do và xóa; có đường liên hệ quản trị viên nếu đã cấu hình.
export function HiddenJobNotice({ reason, onDelete }: HiddenJobNoticeProps) {
  const admin = useContactAdmin();
  const text = formatMessage(MESSAGES.myJobs.hiddenReason, { reason: reason ?? '' });
  return (
    <View style={styles.block}>
      <Banner text={text} />
      <View style={styles.buttons}>
        {admin.isAvailable ? (
          <View style={styles.button}>
            <Button label={MESSAGES.myJobs.contactAdmin} variant="secondary" onPress={admin.open} />
          </View>
        ) : null}
        <View style={styles.button}>
          <Button label={MESSAGES.myJobs.actions.delete} variant="secondary" onPress={onDelete} />
        </View>
      </View>
    </View>
  );
}
