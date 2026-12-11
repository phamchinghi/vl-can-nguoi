import { useState } from 'react';
import { usePathname } from 'expo-router';
import { MESSAGES } from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { useLoginRedirect } from '@/features/auth';
import { useSessionStore } from '@/store/session-store';
import { useReportStatus } from '../hooks/use-report-status';
import { ReportSheet } from './report-sheet';

// FN-15: khách bấm Báo cáo thì đi đăng nhập; đã báo cáo thì nút khóa và đổi chữ (A1).
export function ReportJobButton({ jobId }: { jobId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const isReported = useReportStatus(jobId);
  const isMember = useSessionStore((state) => state.user !== null);
  const login = useLoginRedirect();
  const pathname = usePathname();
  const label = isReported ? MESSAGES.report.alreadySent : MESSAGES.report.title;
  return (
    <>
      <Button
        label={label}
        variant="secondary"
        disabled={isReported}
        onPress={() => (isMember ? setIsOpen(true) : login(pathname))}
      />
      <ReportSheet jobId={jobId} isVisible={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
