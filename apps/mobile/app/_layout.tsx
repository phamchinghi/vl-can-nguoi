import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useSessionRestore } from '@/features/auth/hooks/use-session-restore';
import { AppProviders } from '@/providers/app-providers';
import { defaultServices } from '@/providers/default-services';
import { ServicesProvider } from '@/providers/services-provider';
import { useAppFonts } from '@/theme/use-app-fonts';

SplashScreen.preventAutoHideAsync();

function AppShell() {
  const isFontLoaded = useAppFonts();
  const isSessionRestored = useSessionRestore();
  const isReady = isFontLoaded && isSessionRestored;
  useEffect(() => {
    if (isReady) SplashScreen.hideAsync();
  }, [isReady]);
  if (!isReady) return null;
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}

export default function RootLayout() {
  return (
    <ServicesProvider services={defaultServices}>
      <AppProviders>
        <AppShell />
      </AppProviders>
    </ServicesProvider>
  );
}
