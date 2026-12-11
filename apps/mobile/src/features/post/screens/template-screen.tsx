import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { MESSAGES, UserRole } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { PageTitle } from '@/components/page-title';
import { Screen } from '@/components/screen';
import { TopNav } from '@/components/top-nav';
import { useSessionStore } from '@/store/session-store';
import { LimitSheet } from '../components/limit-sheet';
import { PostStepHeader } from '../components/post-step-header';
import { ResumeSheet } from '../components/resume-sheet';
import { TemplateGrid } from '../components/template-grid';
import { useTemplateStep, type TemplateStep } from '../hooks/use-template-step';
import { POST_STEP } from '@/constants/post';
import { ROUTES } from '@/constants/routes';

function Content({ step }: { step: TemplateStep }) {
  if (step.catalog.isLoading) return <AppText tone="muted">{MESSAGES.common.loading}</AppText>;
  if (step.hasError) {
    return <Button label={MESSAGES.common.retry} variant="secondary" onPress={step.retry} />;
  }
  return (
    <TemplateGrid
      templates={step.catalog.templates}
      selectedId={step.selectedId}
      onSelect={step.select}
    />
  );
}

function StepSheets({ step }: { step: TemplateStep }) {
  return (
    <>
      <LimitSheet
        isVisible={step.isLimitVisible}
        maxActive={step.setup?.maxActive ?? 0}
        onLater={step.close}
        onManage={step.manageJobs}
      />
      <ResumeSheet
        isVisible={step.isResumeVisible}
        onContinue={step.continueDraft}
        onDiscard={step.discardDraft}
      />
    </>
  );
}

function TemplateStepScreen() {
  const step = useTemplateStep();
  const next = (
    <Button label={MESSAGES.post.next} onPress={step.next} disabled={!step.canContinue} />
  );
  return (
    <Screen topBar={<TopNav onClose={step.close} />} footer={next}>
      <PostStepHeader step={POST_STEP.template} />
      <PageTitle title={MESSAGES.post.pickTemplateTitle}>
        {MESSAGES.post.pickTemplateHint}
      </PageTitle>
      <Content step={step} />
      <StepSheets step={step} />
    </Screen>
  );
}

function EmployerOnlyScreen() {
  const router = useRouter();
  const close = useCallback(() => router.replace(ROUTES.home as never), [router]);
  return (
    <Screen topBar={<TopNav onClose={close} />}>
      <AppText tone="muted">{MESSAGES.post.employerOnly}</AppText>
    </Screen>
  );
}

// Chỉ người tuyển đăng tin; máy chủ cũng kiểm vai trò (BR-33, quy tắc 3.1.2).
export function TemplateScreen() {
  const role = useSessionStore((state) => state.user?.role);
  if (role !== UserRole.Employer) return <EmployerOnlyScreen />;
  return <TemplateStepScreen />;
}
