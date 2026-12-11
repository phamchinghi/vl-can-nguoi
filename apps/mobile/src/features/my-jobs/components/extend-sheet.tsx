import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { MESSAGES, allowedDurations, defaultDuration, formatMessage } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { SPACING } from '@/theme/tokens';

interface ExtendSheetProps {
  isVisible: boolean;
  isUrgent: boolean;
  isBusy: boolean;
  onSubmit: (days: number) => void;
  onClose: () => void;
}

const styles = StyleSheet.create({
  content: { gap: SPACING.md },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
});

interface OptionsProps {
  isUrgent: boolean;
  selected: number;
  onSelect: (days: number) => void;
}

function ExtendOptions({ isUrgent, selected, onSelect }: OptionsProps) {
  return (
    <View style={styles.options}>
      {allowedDurations(isUrgent).map((option) => (
        <Chip
          key={option}
          label={formatMessage(MESSAGES.myJobs.extendOption, { days: option })}
          isSelected={option === selected}
          onPress={() => onSelect(option)}
        />
      ))}
    </View>
  );
}

// Gia hạn thêm 3, 7 hoặc 14 ngày (Cần gấp: 1–3 ngày).
export function ExtendSheet({ isVisible, isUrgent, isBusy, onSubmit, onClose }: ExtendSheetProps) {
  const [days, setDays] = useState<number | null>(null);
  const selected = days ?? defaultDuration(isUrgent);
  return (
    <BottomSheet isVisible={isVisible} onClose={onClose}>
      <View style={styles.content}>
        <AppText variant="cardTitle">{MESSAGES.myJobs.extendTitle}</AppText>
        <AppText tone="muted">{MESSAGES.myJobs.extendHint}</AppText>
        <ExtendOptions isUrgent={isUrgent} selected={selected} onSelect={setDays} />
        <Button
          label={MESSAGES.myJobs.extendSubmit}
          disabled={isBusy}
          onPress={() => onSubmit(selected)}
        />
      </View>
    </BottomSheet>
  );
}
