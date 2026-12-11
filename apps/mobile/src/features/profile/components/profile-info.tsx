import { StyleSheet, View } from 'react-native';
import { MESSAGES, UserRole, type ProfileView } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { SPACING } from '@/theme/tokens';

const ROLE_NAMES = {
  [UserRole.Employer]: MESSAGES.profile.roleEmployerName,
  [UserRole.Seeker]: MESSAGES.profile.roleSeekerName,
  [UserRole.Admin]: MESSAGES.tabs.account,
} as const;

const styles = StyleSheet.create({ row: { gap: SPACING.xs } });

function InfoRow({ label, value, help }: { label: string; value: string; help?: string }) {
  return (
    <View style={styles.row}>
      <AppText variant="caption" tone="muted">
        {label}
      </AppText>
      <AppText>{value}</AppText>
      {help ? (
        <AppText variant="caption" tone="muted">
          {help}
        </AppText>
      ) : null}
    </View>
  );
}

// Số điện thoại và vai trò chỉ để xem (FN-03).
export function ProfileInfo({ profile }: { profile: ProfileView }) {
  return (
    <>
      <InfoRow
        label={MESSAGES.profile.phoneLabel}
        value={profile.phone}
        help={MESSAGES.profile.phoneHelp}
      />
      <InfoRow label={MESSAGES.profile.roleLabel} value={ROLE_NAMES[profile.role]} />
    </>
  );
}
