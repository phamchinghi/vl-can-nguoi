import { useRouter } from 'expo-router';
import { MESSAGES, formatMessage } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { ROUTES } from '@/constants/routes';
import { useSessionStore } from '@/store/session-store';

export function AccountScreen() {
  const router = useRouter();
  const user = useSessionStore((state) => state.user);
  return (
    <Screen>
      <AppText variant="screenTitle">{MESSAGES.tabs.account}</AppText>
      {user ? (
        <AppText>{formatMessage(MESSAGES.auth.greeting, { name: user.displayName })}</AppText>
      ) : (
        <Button
          label={MESSAGES.auth.loginButton}
          onPress={() => router.push(ROUTES.login as never)}
        />
      )}
    </Screen>
  );
}
