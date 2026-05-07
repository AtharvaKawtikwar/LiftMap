import { Redirect } from 'expo-router';

export default function LegacyStartRoute() {
  return <Redirect href="/(tabs)/start" />;
}
