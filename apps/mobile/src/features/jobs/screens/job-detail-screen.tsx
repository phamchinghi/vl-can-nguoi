import { useLocalSearchParams } from 'expo-router';
import { MESSAGES, type JobDetailResponse } from '@can-nguoi/shared';
import { SkeletonJobDetail } from '@/components/skeleton-job-detail';
import { Banner } from '@/components/banner';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TopNav } from '@/components/top-nav';
import { ContactBlock } from '@/features/contact';
import { ReportJobButton } from '@/features/reporting';
import { SaveJobButton } from '@/features/saved';
import { ShareJobButton } from '@/features/sharing';
import { JobDetailBody } from '../components/job-detail-body';
import { JobRemoved } from '../components/job-removed';
import { SimilarJobs } from '../components/similar-jobs';
import { useJobDetail } from '../hooks/use-job-detail';
import { useJobNavigation, type JobNavigation } from '../hooks/use-job-navigation';
import { useNow } from '../hooks/use-now';
import { toJobDetailView } from '../lib/to-job-detail-view';

interface LoadedProps {
  data: JobDetailResponse;
  navigation: JobNavigation;
}

function LoadedJob({ data, navigation }: LoadedProps) {
  const view = toJobDetailView(data.job, useNow());
  return (
    <>
      {data.job.isRecruiting ? null : <Banner text={MESSAGES.job.stoppedNotice} />}
      <JobDetailBody job={data.job} view={view} />
      {data.job.isRecruiting ? (
        <>
          <SaveJobButton jobId={data.job.id} />
          <ShareJobButton jobId={data.job.id} />
        </>
      ) : null}
      <ReportJobButton jobId={data.job.id} />
      <SimilarJobs items={data.similar} onOpen={navigation.openJob} />
    </>
  );
}

export function JobDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const detail = useJobDetail(id);
  const navigation = useJobNavigation();
  return (
    <Screen
      topBar={<TopNav onBack={navigation.goBack} />}
      footer={detail.data?.job.isRecruiting ? <ContactBlock jobId={id} /> : undefined}
    >
      {detail.isLoading ? <SkeletonJobDetail /> : null}
      {detail.isNotFound ? <JobRemoved onGoHome={navigation.goHome} /> : null}
      {detail.hasError ? (
        <Button label={MESSAGES.common.retry} variant="secondary" onPress={detail.retry} />
      ) : null}
      {detail.data ? <LoadedJob data={detail.data} navigation={navigation} /> : null}
    </Screen>
  );
}
