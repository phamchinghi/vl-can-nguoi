import { StyleSheet } from 'react-native';
import { AppText } from '@/components/app-text';
import { COLORS } from '@/theme/tokens';
import { splitHighlights } from '../lib/split-highlights';

interface HighlightedTextProps {
  text: string;
  keywords: readonly string[];
}

const styles = StyleSheet.create({ mark: { backgroundColor: COLORS.warnBg } });

export function HighlightedText({ text, keywords }: HighlightedTextProps) {
  const parts = splitHighlights(text, keywords);
  return (
    <AppText>
      {parts.map((part, index) => (
        <AppText key={`${index}-${part.text}`} style={part.isMatch ? styles.mark : undefined}>
          {part.text}
        </AppText>
      ))}
    </AppText>
  );
}
