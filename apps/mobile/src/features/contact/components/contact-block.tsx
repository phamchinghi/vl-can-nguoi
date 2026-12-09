import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Banner } from '@/components/banner';
import { Button } from '@/components/button';
import { ROUTES } from '@/constants/routes';
import { useLoginRedirect } from '@/features/auth';
import { useJobContact, useViewerId } from '../hooks/use-job-contact';
import { ContactDetails } from './contact-details';
import { ContactGuest } from './contact-guest';

interface ContactBlockProps {
  jobId: string;
}

function ViewerContact({ jobId, userId }: ContactBlockProps & { userId: string }) {
  const state = useJobContact(jobId, userId);
  if (state.isLoading) return <AppText tone="muted">{MESSAGES.contact.loading}</AppText>;
  if (state.contact) return <ContactDetails jobId={jobId} contact={state.contact} />;
  return (
    <>
      <Banner text={state.errorText ?? MESSAGES.contact.loadFailed} />
      <Button label={MESSAGES.common.retry} variant="secondary" onPress={state.retry} />
    </>
  );
}

// FN-11: khách thấy nút đăng nhập; người đã đăng nhập thấy liên hệ lấy từ API riêng.
export function ContactBlock({ jobId }: ContactBlockProps) {
  const userId = useViewerId();
  const login = useLoginRedirect();
  if (!userId) return <ContactGuest onLogin={() => login(ROUTES.jobDetail(jobId))} />;
  return <ViewerContact jobId={jobId} userId={userId} />;
}
