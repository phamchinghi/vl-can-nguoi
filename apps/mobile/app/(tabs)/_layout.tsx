import { Tabs } from 'expo-router';
import { MESSAGES } from '@can-nguoi/shared';
import { TabIcon } from '@/components/tab-icon';
import { TAB_ORDER, TabName } from '@/constants/tabs';
import { usePostTabListeners } from '@/features/post';
import { useVisibleTabs } from '@/features/auth/hooks/use-visible-tabs';
import { BORDER_WIDTH, COLORS, FONT_FAMILY, FONT_SIZE, TAB_BAR_HEIGHT } from '@/theme/tokens';

const TAB_TITLES: Record<TabName, string> = {
  [TabName.Home]: MESSAGES.tabs.home,
  [TabName.Saved]: MESSAGES.tabs.saved,
  [TabName.Post]: MESSAGES.tabs.post,
  [TabName.Account]: MESSAGES.tabs.account,
  [TabName.Moderation]: MESSAGES.tabs.moderation,
};

const SCREEN_OPTIONS = {
  headerShown: false,
  tabBarActiveTintColor: COLORS.accent,
  tabBarInactiveTintColor: COLORS.muted,
  tabBarLabelStyle: { fontFamily: FONT_FAMILY.medium, fontSize: FONT_SIZE.tabLabel },
  tabBarStyle: {
    height: TAB_BAR_HEIGHT,
    backgroundColor: COLORS.surface,
    borderTopWidth: BORDER_WIDTH,
    borderTopColor: COLORS.border,
  },
} as const;

export default function TabsLayout() {
  const visibleTabs = useVisibleTabs();
  const postListeners = usePostTabListeners();
  return (
    <Tabs screenOptions={SCREEN_OPTIONS}>
      {TAB_ORDER.map((name) => (
        <Tabs.Screen
          key={name}
          name={name}
          listeners={name === TabName.Post ? postListeners : undefined}
          options={{
            title: TAB_TITLES[name],
            href: visibleTabs.includes(name) ? undefined : null,
            tabBarIcon: ({ color }) => <TabIcon tab={name} color={color} />,
          }}
        />
      ))}
    </Tabs>
  );
}
