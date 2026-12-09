import { StyleSheet, View } from 'react-native';
import { MESSAGES, type JobListItem } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { JobCard } from '@/components/job-card';
import { LIST_GAP } from '@/theme/tokens';
import { useJobCards } from '../hooks/use-job-cards';

interface SimilarJobsProps {
  items: JobListItem[];
  onOpen: (id: string) => void;
}

const styles = StyleSheet.create({ list: { gap: LIST_GAP } });

export function SimilarJobs({ items, onOpen }: SimilarJobsProps) {
  const cards = useJobCards(items);
  if (cards.length === 0) return null;
  return (
    <View style={styles.list}>
      <AppText variant="label" tone="muted">
        {MESSAGES.job.similarJobs}
      </AppText>
      {cards.map((card) => (
        <JobCard key={card.id} job={card} onPress={onOpen} />
      ))}
    </View>
  );
}
