import { ScrollView, StyleSheet } from 'react-native';
import { MESSAGES, formatMessage, type EmployerJobCounts } from '@can-nguoi/shared';
import { Chip } from '@/components/chip';
import { MY_JOB_TABS, type MyJobTab } from '@/constants/my-jobs';
import { SPACING } from '@/theme/tokens';

interface MyJobsTabsProps {
  active: MyJobTab;
  counts: EmployerJobCounts | undefined;
  onSelect: (tab: MyJobTab) => void;
}

const styles = StyleSheet.create({ row: { gap: SPACING.sm } });

function tabLabel(tab: MyJobTab, counts: EmployerJobCounts | undefined): string {
  const count = counts ? counts[tab] : 0;
  return formatMessage(MESSAGES.myJobs.tabLabel, { name: MESSAGES.myJobs.tabs[tab], count });
}

export function MyJobsTabs({ active, counts, onSelect }: MyJobsTabsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {MY_JOB_TABS.map((tab) => (
        <Chip
          key={tab}
          label={tabLabel(tab, counts)}
          isSelected={tab === active}
          onPress={() => onSelect(tab)}
        />
      ))}
    </ScrollView>
  );
}
