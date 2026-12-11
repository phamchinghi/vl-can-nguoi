import { Pressable } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { HIT_SLOP } from '@/theme/tokens';
import { COLORS } from '@/theme/tokens';
import { Icon } from './icon';

interface SaveIconButtonProps {
  isSaved: boolean;
  onPress?: () => void;
}

// FN-13: biểu tượng Lưu trên thẻ tin. Không có onPress thì chỉ để hiển thị.
export function SaveIconButton({ isSaved, onPress }: SaveIconButtonProps) {
  const color = isSaved ? COLORS.accent : COLORS.muted;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isSaved ? MESSAGES.saved.unsave : MESSAGES.saved.save}
      disabled={!onPress}
      hitSlop={HIT_SLOP}
      onPress={onPress}
    >
      <Icon name="bookmark" color={color} isFilled={isSaved} />
    </Pressable>
  );
}
