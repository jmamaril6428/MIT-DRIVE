import React, { useEffect, useState } from 'react';
import { Stack, ThemeProvider, DefaultTheme } from 'expo-router';
import { useFonts } from 'expo-font';
import { Newsreader_400Regular, Newsreader_400Regular_Italic } from '@expo-google-fonts/newsreader';
import { SourceSans3_400Regular, SourceSans3_600SemiBold } from '@expo-google-fonts/source-sans-3';
import * as SplashScreen from 'expo-splash-screen';
import { PaperProvider } from 'react-native-paper';
import { FavoritesProvider } from '@/src/context/FavoritesContext';
import { colors } from '@/constants/theme';
import { StatusBar } from 'expo-status-bar';

SplashScreen.preventAutoHideAsync();

const customTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
  },
};

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Newsreader_400Regular,
    Newsreader_400Regular_Italic,
    SourceSans3_400Regular,
    SourceSans3_600SemiBold,
  });

  const [splashHidden, setSplashHidden] = useState(false);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().then(() => setSplashHidden(true)).catch(() => setSplashHidden(true));
    }
    // Safety timeout
    const t = setTimeout(() => {
      SplashScreen.hideAsync().catch(() => {});
      setSplashHidden(true);
    }, 5000);
    return () => clearTimeout(t);
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <ThemeProvider value={customTheme}>
      <PaperProvider>
        <FavoritesProvider>
          <StatusBar style="light" />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="tabs" />
            <Stack.Screen
              name="site/[id]"
              options={{
                animation: 'slide_from_right',
              }}
            />
          </Stack>
        </FavoritesProvider>
      </PaperProvider>
    </ThemeProvider>
  );
}
