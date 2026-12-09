import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MESSAGES, UserRole } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { ROUTES } from '@/constants/routes';
import { useSessionStore } from '@/store/session-store';
import { BIG_ICON, COLORS, SPACING } from '@/theme/tokens';

const styles = StyleSheet.create({
  center: { alignItems: 'center', paddingTop: BIG_ICON.topOffset, gap: SPACING.md },
  circle: {
    width: BIG_ICON.size,
    height: BIG_ICON.size,
    borderRadius: BIG_ICON.radius,
    backgroundColor: COLORS.infoBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hint: { textAlign: 'center' },
});

function PostFirstButton() {
  const router = useRouter();
  return (
    <Button label={MESSAGES.job.postFirst} onPress={() => router.push(ROUTES.post as never)} />
  );
}

// FN-08 A1: chưa có tin nào; người tuyển có thêm nút đăng tin đầu tiên.
export function JobListEmpty() {
  const role = useSessionStore((state) => state.user?.role);
  return (
    <View style={styles.center}>
      <View style={styles.circle}>
        <Icon name="inbox" color={COLORS.muted} size={BIG_ICON.glyph} />
      </View>
      <AppText variant="cardTitle">{MESSAGES.job.emptyList}</AppText>
      <AppText tone="muted" style={styles.hint}>
        {MESSAGES.job.emptyListHint}
      </AppText>
      {role === UserRole.Employer ? <PostFirstButton /> : null}
    </View>
  );
}
