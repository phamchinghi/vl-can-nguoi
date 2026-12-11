import { useRouter } from 'expo-router';
import { MESSAGES, UserRole, formatMessage, type SessionUser } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { ROUTES } from '@/constants/routes';
import { useSessionStore } from '@/store/session-store';
import { LogoutButton } from '../components/logout-button';

function MyJobsButton() {
  const router = useRouter();
  return (
    <Button
      label={MESSAGES.myJobs.title}
      variant="secondary"
      onPress={() => router.push(ROUTES.myJobs as never)}
    />
  );
}

function MemberSection({ user }: { user: SessionUser }) {
  const router = useRouter();
  return (
    <>
      <AppText>{formatMessage(MESSAGES.auth.greeting, { name: user.displayName })}</AppText>
      <Button
        label={MESSAGES.profile.openButton}
        variant="secondary"
        onPress={() => router.push(ROUTES.myProfile as never)}
      />
      {user.role === UserRole.Employer ? <MyJobsButton /> : null}
      <LogoutButton />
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
