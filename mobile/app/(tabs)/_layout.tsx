import { Redirect, Tabs } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { BottomTabIcon } from '@/components/layout/BottomTabIcon';
import { useAuth } from '@/contexts/AuthContext';
import { palette, radius, typefaces } from '@/src/theme';

type TabName = 'dashboard' | 'start' | 'squad' | 'history' | 'profile';

function TabIcon({ name, color, focused }: { name: TabName; color: string; focused: boolean }) {
  const isStart = name === 'start';

  return (
    <View style={[styles.iconWrap, isStart && styles.startIconWrap, focused && styles.activeIconWrap]}>
      <BottomTabIcon name={name} size={22} color={isStart ? palette.text : color} focused={focused} />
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
        tabBarInactiveTintColor: palette.muted,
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
          tabBarIcon: ({ color, focused }) => <TabIcon name="start" color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="squad"
        options={{
          title: 'Squad',
          tabBarIcon: ({ color, focused }) => <TabIcon name="squad" color={color} focused={focused} />,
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
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: Platform.OS === 'ios' ? 84 : 74,
    borderColor: palette.border,
    borderTopWidth: 1,
    backgroundColor: palette.surface,
    paddingTop: 9,
    paddingBottom: Platform.OS === 'ios' ? 15 : 10,
    ...(Platform.OS === 'ios'
      ? {
          shadowColor: palette.black,
          shadowOpacity: 0.38,
          shadowRadius: 24,
          shadowOffset: { width: 0, height: 12 },
        }
      : Platform.OS === 'android'
        ? { elevation: 14 }
        : {}),
  },
  item: {
    borderRadius: radius.pill,
  },
  iconWrap: {
    alignItems: 'center',
    height: 30,
    justifyContent: 'center',
    width: 36,
  },
  activeIconWrap: {
    backgroundColor: 'transparent',
  },
  startIconWrap: {
    backgroundColor: palette.orange,
    borderRadius: radius.pill,
    height: 42,
    marginTop: -12,
    width: 48,
  },
  label: {
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
});
