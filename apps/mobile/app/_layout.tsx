import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { AppProviders } from '@/providers/app-providers';
import { useAppFonts } from '@/theme/use-app-fonts';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const isFontLoaded = useAppFonts();
  useEffect(() => {
    if (isFontLoaded) SplashScreen.hideAsync();
  }, [isFontLoaded]);
  if (!isFontLoaded) return null;
  return (
    <AppProviders>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </AppProviders>
  );
}
