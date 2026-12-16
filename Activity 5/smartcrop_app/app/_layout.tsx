import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerStyle: { backgroundColor: '#065f46' }, headerTintColor: '#fff', headerTitleStyle: { fontWeight: '700' } }}>
        <Stack.Screen name="index" options={{ title: 'SmartCrop' }} />
        <Stack.Screen name="capture" options={{ title: 'Capture leaf' }} />
        <Stack.Screen name="result" options={{ title: 'Diagnosis' }} />
        <Stack.Screen name="about" options={{ title: 'About SmartCrop' }} />
      </Stack>
    </SafeAreaProvider>
  );
}
