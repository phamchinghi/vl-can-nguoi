import { MESSAGES } from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { useSaveToggle } from '../hooks/use-save-toggle';

export function SaveJobButton({ jobId }: { jobId: string }) {
  const { isSaved, toggle } = useSaveToggle();
  const label = isSaved(jobId) ? MESSAGES.saved.unsave : MESSAGES.saved.save;
  return <Button label={label} variant="secondary" onPress={() => toggle(jobId)} />;
}
