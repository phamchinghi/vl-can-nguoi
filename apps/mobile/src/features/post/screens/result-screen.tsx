import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { JobStatus, MESSAGES, formatMessage, type CreateJobResponse } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { ShareJobButton } from '@/features/sharing';
import { ROUTES } from '@/constants/routes';
import { BIG_ICON, COLORS, SPACING } from '@/theme/tokens';
import { usePostDraftStore } from '../state/post-draft-store';

const styles = StyleSheet.create({
  center: { alignItems: 'center', paddingTop: BIG_ICON.topOffset, gap: SPACING.md },
  circle: {
    width: BIG_ICON.size,
    height: BIG_ICON.size,
    borderRadius: BIG_ICON.radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ok: { backgroundColor: COLORS.infoBg },
  pending: { backgroundColor: COLORS.warnBg },
  text: { textAlign: 'center' },
  actions: { width: '100%', gap: SPACING.sm, marginTop: SPACING.xxl },
});

function ResultIcon({ isPending }: { isPending: boolean }) {
  const color = isPending ? COLORS.warn : COLORS.ok;
  return (
    <View style={[styles.circle, isPending ? styles.pending : styles.ok]}>
      <Icon name={isPending ? 'clock' : 'check'} color={color} size={BIG_ICON.glyph} />
    </View>
  );
}

function resultTexts(result: CreateJobResponse, isPending: boolean) {
  if (isPending) return { title: MESSAGES.post.pendingTitle, body: MESSAGES.post.pendingBody };
  const params = { title: result.title, count: result.durationDays };
  return {
    title: MESSAGES.post.successTitle,
    body: formatMessage(MESSAGES.post.successBody, params),
  };
}

function ResultAction({ result, isPending }: { result: CreateJobResponse; isPending: boolean }) {
  const router = useRouter();
  const target = isPending ? ROUTES.home : ROUTES.jobDetail(result.id);
  const label = isPending ? MESSAGES.job.goHome : MESSAGES.post.viewJob;
  return <Button label={label} onPress={() => router.replace(target as never)} />;
}

function ResultActions({ result, isPending }: { result: CreateJobResponse; isPending: boolean }) {
  return (
    <View style={styles.actions}>
      {isPending ? null : (
        <ShareJobButton jobId={result.id} label={MESSAGES.share.afterPostButton} />
      )}
      <ResultAction result={result} isPending={isPending} />
    </View>
  );
}

// Kết quả đăng: Đang tuyển (hiện ngay) hoặc Chờ duyệt (A1).
export function ResultScreen() {
  const result = usePostDraftStore((state) => state.result);
  if (!result) return null;
  const isPending = result.status === JobStatus.PendingReview;
  const texts = resultTexts(result, isPending);
  return (
    <Screen>
      <View style={styles.center}>
        <ResultIcon isPending={isPending} />
        <AppText variant="screenTitle">{texts.title}</AppText>
        <AppText tone="muted" style={styles.text}>
          {texts.body}
        </AppText>
        <ResultActions result={result} isPending={isPending} />
      </View>
    </Screen>
  );
}
