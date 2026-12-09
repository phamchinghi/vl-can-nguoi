import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { ROUTES } from '@/constants/routes';
import { useSessionStore } from '@/store/session-store';
import { AVATAR_RADIUS, AVATAR_SIZE, COLORS, RADIUS, SPACING } from '@/theme/tokens';
import { toInitials } from '../lib/initials';

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  pill: {
    backgroundColor: COLORS.accentSoft,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_RADIUS,
    backgroundColor: COLORS.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

function LoginPill() {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(ROUTES.login as never)}
      style={styles.pill}
    >
      <AppText variant="label" tone="accent">
        {MESSAGES.auth.loginButton}
      </AppText>
    </Pressable>
  );
}

function Avatar({ name }: { name: string }) {
  return (
    <View style={styles.avatar}>
      <AppText variant="label" tone="accent">
        {toInitials(name)}
      </AppText>
    </View>
  );
}

export function HomeAppBar() {
  const user = useSessionStore((state) => state.user);
  return (
    <View style={styles.bar}>
      <View>
        <AppText variant="screenTitle">{MESSAGES.common.appName}</AppText>
        <AppText variant="caption" tone="muted">
          {MESSAGES.common.appTagline}
        </AppText>
      </View>
      {user ? <Avatar name={user.displayName} /> : <LoginPill />}
    </View>
  );
}
