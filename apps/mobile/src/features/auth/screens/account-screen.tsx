import { useRouter } from 'expo-router';
import { MESSAGES, UserRole, formatMessage, type SessionUser } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { ROUTES } from '@/constants/routes';
import { useSessionStore } from '@/store/session-store';

function MemberSection({ user }: { user: SessionUser }) {
  const router = useRouter();
  return (
    <>
      <AppText>{formatMessage(MESSAGES.auth.greeting, { name: user.displayName })}</AppText>
      {user.role === UserRole.Employer ? (
        <Button
          label={MESSAGES.myJobs.title}
          variant="secondary"
          onPress={() => router.push(ROUTES.myJobs as never)}
        />
      ) : null}
    </>
  );
}

function GuestSection() {
  const router = useRouter();
  return (
    <Button label={MESSAGES.auth.loginButton} onPress={() => router.push(ROUTES.login as never)} />
  );
}

export function AccountScreen() {
  const user = useSessionStore((state) => state.user);
  return (
    <Screen>
      <AppText variant="screenTitle">{MESSAGES.tabs.account}</AppText>
      {user ? <MemberSection user={user} /> : <GuestSection />}
    </Screen>
  );
}
