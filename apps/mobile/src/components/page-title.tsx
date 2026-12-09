import { StyleSheet, View } from 'react-native';
import type { ReactNode } from 'react';
import { SPACING } from '@/theme/tokens';
import { AppText } from './app-text';

interface PageTitleProps {
  title: string;
  children?: ReactNode;
}

const styles = StyleSheet.create({ block: { gap: SPACING.xs } });

// Tiêu đề màn 20/700 và dòng phụ 13 muted, theo .page-title của bản mẫu.
export function PageTitle({ title, children }: PageTitleProps) {
  return (
    <View style={styles.block}>
      <AppText variant="screenTitle">{title}</AppText>
      {children ? (
        <AppText variant="subtitle" tone="muted">
          {children}
        </AppText>
      ) : null}
    </View>
  );
}
