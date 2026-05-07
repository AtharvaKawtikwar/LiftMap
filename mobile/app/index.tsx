import { Redirect } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useAuth } from '@/contexts/AuthContext';
import { palette } from '@/src/theme';

export default function IndexScreen() {
  const { loading, session, profile, isDemoMode } = useAuth();

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={palette.orange} />
      </View>
    );
  }

  if (!isDemoMode && !session) {
    return <Redirect href="/auth/login" />;
  }

  if (!isDemoMode && !profile) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)/dashboard" />;
}

const styles = StyleSheet.create({
  loading: {
    alignItems: 'center',
    backgroundColor: palette.background,
    flex: 1,
    justifyContent: 'center',
  },
});
