import { StyleSheet, Text, type TextProps } from 'react-native';
import { COLORS, FONT_FAMILY, FONT_SIZE, LINE_HEIGHT } from '@/theme/tokens';

export type TextVariant = 'body' | 'caption' | 'label' | 'subtitle' | 'cardTitle' | 'screenTitle';

interface AppTextProps extends TextProps {
  variant?: TextVariant;
  tone?: 'default' | 'muted' | 'accent' | 'urgent' | 'warn' | 'ok' | 'onAccent';
}

const styles = StyleSheet.create({
  body: { fontFamily: FONT_FAMILY.regular, fontSize: FONT_SIZE.body, lineHeight: LINE_HEIGHT.body },
  caption: { fontFamily: FONT_FAMILY.regular, fontSize: FONT_SIZE.caption },
  subtitle: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.subtitle,
    lineHeight: LINE_HEIGHT.subtitle,
  },
  label: { fontFamily: FONT_FAMILY.semibold, fontSize: FONT_SIZE.label },
  cardTitle: { fontFamily: FONT_FAMILY.semibold, fontSize: FONT_SIZE.cardTitle },
  screenTitle: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE.screenTitle,
    lineHeight: LINE_HEIGHT.title,
  },
  default: { color: COLORS.text },
  muted: { color: COLORS.muted },
  accent: { color: COLORS.accent },
  urgent: { color: COLORS.urgent },
  warn: { color: COLORS.warn },
  ok: { color: COLORS.ok },
  onAccent: { color: COLORS.onAccent },
});

export function AppText({ variant = 'body', tone = 'default', style, ...rest }: AppTextProps) {
  return <Text style={[styles[variant], styles[tone], style]} {...rest} />;
}
