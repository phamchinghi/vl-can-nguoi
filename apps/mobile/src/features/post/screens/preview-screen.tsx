import { useRouter } from 'expo-router';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Banner } from '@/components/banner';
import { Screen } from '@/components/screen';
import { TopNav } from '@/components/top-nav';
import { POST_STEP } from '@/constants/post';
import { ROUTES } from '@/constants/routes';
import { JobDetailBody, toJobDetailView } from '@/features/jobs';
import { LimitSheet } from '../components/limit-sheet';
import { PostStepHeader } from '../components/post-step-header';
import { PreviewFooter } from '../components/preview-footer';
import { usePreviewStep, type PreviewStep } from '../hooks/use-preview-step';

function PreviewBody({ step }: { step: PreviewStep }) {
  const { job, submitJob } = step;
  return (
    <>
      <Banner text={MESSAGES.post.previewHint} />
      {job ? <JobDetailBody job={job} view={toJobDetailView(job, step.now)} /> : null}
      {submitJob.errorText ? <AppText tone="urgent">{submitJob.errorText}</AppText> : null}
    </>
  );
}

export function PreviewScreen() {
  const router = useRouter();
  const step = usePreviewStep();
  const { submitJob } = step;
  const footer = (
    <PreviewFooter isBusy={submitJob.isBusy} onEdit={step.onEdit} onSubmit={step.onSubmit} />
  );
  return (
    <Screen topBar={<TopNav onBack={step.onEdit} />} footer={footer}>
      <PostStepHeader step={POST_STEP.preview} />
      <PreviewBody step={step} />
      <LimitSheet
        isVisible={submitJob.isLimitReached}
        maxActive={0}
        onLater={submitJob.closeLimit}
        onManage={() => router.replace(ROUTES.myJobs as never)}
      />
    </Screen>
  );
}
