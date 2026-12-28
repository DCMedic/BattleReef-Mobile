import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { useWindowDimensions, type ColorValue } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Brand } from '@/constants/theme';

type TabIconName = React.ComponentProps<typeof Ionicons>['name'];

function icon(name: TabIconName) {
  function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    return <Ionicons color={typeof color === 'string' ? color : Brand.textMuted} name={name} size={size} />;
  }
  TabIcon.displayName = `TabIcon(${name})`;
  return TabIcon;
}

export default function TabLayout() {
  const { width, fontScale } = useWindowDimensions();
  const paddingBottom = Math.max(8, useSafeAreaInsets().bottom);
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: Brand.background },
        tabBarActiveTintColor: Brand.cyan,
        tabBarInactiveTintColor: Brand.textMuted,
        tabBarStyle: {
          backgroundColor: Brand.surface,
          borderTopColor: Brand.border,
          height: (fontScale > 1.3 ? 68 : 58) + paddingBottom,
          paddingBottom,
          paddingTop: 7,
        },
        tabBarLabelStyle: { fontSize: fontScale > 1.3 ? 12 : 11, fontWeight: '700' },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon('home-outline') }} />
      <Tabs.Screen name="logbook" options={{ title: 'Timeline', tabBarIcon: icon('time-outline') }} />
      <Tabs.Screen name="tasks" options={{ title: 'Tasks', tabBarIcon: icon('checkmark-circle-outline') }} />
      <Tabs.Screen name="inventory" options={{ title: 'Inventory', tabBarLabel: width < 360 || fontScale > 1.3 ? 'Stock' : 'Inventory', tabBarAccessibilityLabel: 'Inventory', tabBarIcon: icon('cube-outline') }} />
      <Tabs.Screen name="settings" options={{ title: 'More', tabBarIcon: icon('grid-outline') }} />
    </Tabs>
  );
}
