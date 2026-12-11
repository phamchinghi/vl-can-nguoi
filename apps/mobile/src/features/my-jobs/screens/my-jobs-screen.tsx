import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { MESSAGES } from '@can-nguoi/shared';
import { Banner } from '@/components/banner';
import { PageTitle } from '@/components/page-title';
import { Screen } from '@/components/screen';
import { TopNav } from '@/components/top-nav';
import { ROUTES } from '@/constants/routes';
import { useNoticeStore } from '@/store/notice-store';
import { JobSheetsHost } from '../components/job-sheets-host';
import { MyJobsList } from '../components/my-jobs-list';
import { MyJobsTabs } from '../components/my-jobs-tabs';
import { useJobMutations } from '../hooks/use-job-mutations';
import { useJobSheets } from '../hooks/use-job-sheets';
import { useMyJobs } from '../hooks/use-my-jobs';

function currentDate(): Date {
  return new Date();
}

// FN-06: danh sách tin đã đăng, chia theo trạng thái, kèm thao tác theo từng tin.
export function MyJobsScreen() {
  const router = useRouter();
  const state = useMyJobs();
  const sheets = useJobSheets();
  const mutations = useJobMutations();
  const notice = useNoticeStore((store) => store.notice);
  const clearNotice = useNoticeStore((store) => store.clear);
  useEffect(() => clearNotice, [clearNotice]);
  return (
    <Screen topBar={<TopNav onBack={() => router.replace(ROUTES.account as never)} />}>
      <PageTitle title={MESSAGES.myJobs.title} />
      {notice ? <Banner text={notice} /> : null}
      <MyJobsTabs active={state.tab} counts={state.data?.counts} onSelect={state.setTab} />
      <MyJobsList state={state} sheets={sheets} now={currentDate()} />
      <JobSheetsHost sheets={sheets} mutations={mutations} />
    </Screen>
  );
}
