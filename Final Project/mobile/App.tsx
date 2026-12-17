/**
 * PanHeritage Connect — mobile app (React Native + Expo).
 * MITS02a Final Project · Julius Cesar O. Mamaril (MIT-25-1-SAS-0137)
 */
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <AppNavigator />
    </SafeAreaProvider>
  );
}
