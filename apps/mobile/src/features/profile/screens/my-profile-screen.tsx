import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { PageTitle } from '@/components/page-title';
import { Screen } from '@/components/screen';
import { ProfileEditor } from '../components/profile-editor';
import { ProfileTopBar } from '../components/profile-top-bar';
import { useProfile } from '../hooks/use-profile';

function Message({ children }: { children: React.ReactNode }) {
  return (
    <Screen topBar={<ProfileTopBar />}>
      <PageTitle title={MESSAGES.profile.title} />
      {children}
    </Screen>
  );
}

// FN-03: màn Hồ sơ. Tải hồ sơ rồi mới dựng biểu mẫu để giá trị ban đầu luôn đúng.
export function MyProfileScreen() {
  const query = useProfile();
  if (query.data) return <ProfileEditor profile={query.data} />;
  if (query.isError) {
    return (
      <Message>
        <AppText tone="urgent">{MESSAGES.profile.loadFailed}</AppText>
        <Button label={MESSAGES.common.retry} variant="secondary" onPress={() => query.refetch()} />
      </Message>
    );
  }
  return (
    <Message>
      <AppText tone="muted">{MESSAGES.common.loading}</AppText>
    </Message>
  );
}
