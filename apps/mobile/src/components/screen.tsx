import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BORDER_WIDTH, COLORS, SPACING } from '@/theme/tokens';

interface ScreenProps {
  children: ReactNode;
  footer?: ReactNode;
  topBar?: ReactNode;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.surface },
  content: { paddingHorizontal: SPACING.xl, paddingBottom: SPACING.xl, gap: SPACING.lg },
  contentNoBar: { paddingTop: SPACING.xl },
  footer: {
    padding: SPACING.xl,
    backgroundColor: COLORS.surface,
    borderTopWidth: BORDER_WIDTH,
    borderTopColor: COLORS.border,
    gap: SPACING.md,
  },
});

// Màn đăng nhập/đăng ký nền trắng; nút chính ghim ở đáy theo bản mẫu.
export function Screen({ children, footer, topBar }: ScreenProps) {
  return (
    <SafeAreaView style={styles.safe}>
      {topBar}
      <KeyboardAvoidingView
        style={styles.safe}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[styles.content, !topBar && styles.contentNoBar]}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
        {footer ? <View style={styles.footer}>{footer}</View> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
