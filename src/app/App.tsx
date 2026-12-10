import { useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import RootNavigator from './navigation/RootNavigator';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { AppSplashScreen } from '@/components/ui/AppSplashScreen';

SplashScreen.preventAutoHideAsync();
SplashScreen.hideAsync();

export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <ThemeProvider>
      <RootNavigator />
      {!splashDone && <AppSplashScreen onFinish={() => setSplashDone(true)} />}
    </ThemeProvider>
  );
}
