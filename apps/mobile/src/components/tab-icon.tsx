import { StyleSheet, View, type ColorValue } from 'react-native';
import type { IconName } from '@/constants/icon-paths';
import { TabName } from '@/constants/tabs';
import { COLORS, ICON_SIZE, PLUS_BUTTON } from '@/theme/tokens';
import { Icon } from './icon';

const TAB_ICONS: Record<TabName, IconName> = {
  [TabName.Home]: 'home',
  [TabName.Saved]: 'bookmark',
  [TabName.Post]: 'plus',
  [TabName.Account]: 'user',
  [TabName.Moderation]: 'shield',
};

const styles = StyleSheet.create({
  plus: {
    width: PLUS_BUTTON.size,
    height: PLUS_BUTTON.size,
    borderRadius: PLUS_BUTTON.radius,
    marginTop: PLUS_BUTTON.lift,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

// Tab Đăng tin là nút cộng nổi màu nhấn, các tab khác là biểu tượng đường nét (bản mẫu .tabbar).
export function TabIcon({ tab, color }: { tab: TabName; color: ColorValue }) {
  if (tab === TabName.Post) {
    return (
      <View style={styles.plus}>
        <Icon name="plus" color={COLORS.onAccent} size={ICON_SIZE.plus} />
      </View>
    );
  }
  return <Icon name={TAB_ICONS[tab]} color={String(color)} size={ICON_SIZE.tab} />;
}
