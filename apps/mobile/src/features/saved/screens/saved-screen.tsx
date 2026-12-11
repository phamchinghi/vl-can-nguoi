import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { useJobNavigation } from '@/features/jobs';
import { COLORS, SPACING } from '@/theme/tokens';
import { SavedGuest } from '../components/saved-guest';
import { SavedList } from '../components/saved-list';
import { useViewerId } from '../hooks/use-viewer-id';

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },
  title: { padding: SPACING.xl },
  guest: { paddingHorizontal: SPACING.xl },
});

// FN-13: tab Đã lưu. Khách thấy lời mời đăng nhập; người đã đăng nhập thấy danh sách theo thời điểm lưu.
export function SavedScreen() {
  const userId = useViewerId();
  const { openJob } = useJobNavigation();
  return (
    <SafeAreaView style={styles.screen}>
      <AppText variant="screenTitle" style={styles.title}>
        {MESSAGES.tabs.saved}
      </AppText>
      {userId ? <SavedList onOpenJob={openJob} /> : <SavedGuest />}
    </SafeAreaView>
  );
}
