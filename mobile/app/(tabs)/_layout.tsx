import { Redirect, Tabs } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { BottomTabIcon } from '@/components/layout/BottomTabIcon';
import { useAuth } from '@/contexts/AuthContext';
import { palette, radius, shadows, typefaces } from '@/src/theme';

type TabName = 'dashboard' | 'start' | 'history' | 'profile';

function TabIcon({ name, color, focused }: { name: TabName; color: string; focused: boolean }) {
  const isStart = name === 'start';

  return (
    <View style={[styles.iconWrap, isStart && styles.startIconWrap, focused && !isStart && styles.activeIconWrap]}>
      <BottomTabIcon name={name} size={isStart ? 28 : 23} color={isStart ? palette.text : color} focused={focused} />
    </View>
  );
}

export default function TabLayout() {
  const { loading, session, profile, isDemoMode } = useAuth();

  if (loading) {
    return null;
  }

  if (!isDemoMode && !session) {
    return <Redirect href="/auth/login" />;
  }

  if (!isDemoMode && !profile) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: palette.orange,
        tabBarInactiveTintColor: palette.textSecondary,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,
        tabBarItemStyle: styles.item,
      }}>
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => <TabIcon name="dashboard" color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="start"
        options={{
          title: 'Start',
          tabBarLabel: () => null,
          tabBarIcon: ({ color, focused }) => <TabIcon name="start" color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="squad"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarIcon: ({ color, focused }) => <TabIcon name="history" color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => <TabIcon name="profile" color={color} focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderTopWidth: 2,
    bottom: 0,
    height: Platform.OS === 'ios' ? 92 : 82,
    left: 0,
    paddingBottom: Platform.OS === 'ios' ? 18 : 12,
    paddingTop: 8,
    position: 'absolute',
    right: 0,
  },
  item: {
    borderRadius: radius.pill,
  },
  iconWrap: {
    alignItems: 'center',
    borderRadius: radius.pill,
    height: 34,
    justifyContent: 'center',
    width: 44,
  },
  activeIconWrap: {
    backgroundColor: 'rgba(255,107,53,0.08)',
  },
  startIconWrap: {
    backgroundColor: palette.orange,
    borderRadius: radius.pill,
    height: 56,
    marginTop: -18,
    width: 56,
    ...shadows.orange,
  },
  label: {
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '600',
  },
});
