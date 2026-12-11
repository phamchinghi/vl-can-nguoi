import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MESSAGES, buildShareSummary } from '@can-nguoi/shared';
import { JobShareView } from '@/components/job-share-view';
import { fetchPublicJob } from '@/lib/fetch-public-job';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SITE_LOCALE = 'vi_VN';

// FN-12: bản xem trước khi dán link gồm tiêu đề, lương, ca, khu vực; không có liên hệ (BR-33).
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await fetchPublicJob(slug);
  if (!job) return { title: MESSAGES.share.webNotFound };
  const description = buildShareSummary(job);
  return {
    title: `${job.title} | ${MESSAGES.common.appName}`,
    description,
    openGraph: {
      title: job.title,
      description,
      siteName: MESSAGES.common.appName,
      locale: SITE_LOCALE,
      type: 'website',
    },
  };
}

export default async function JobSharePage({ params }: PageProps) {
  const { slug } = await params;
  const job = await fetchPublicJob(slug);
  if (!job) notFound();
  return <JobShareView job={job} />;
}
