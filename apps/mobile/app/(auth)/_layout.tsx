import { Stack } from 'expo-router';

const OPTIONS = { headerShown: false } as const;

export default function AuthLayout() {
  return <Stack screenOptions={OPTIONS} />;
}
