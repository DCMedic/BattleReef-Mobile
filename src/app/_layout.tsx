import * as Notifications from 'expo-notifications';
import { DarkTheme, Stack, ThemeProvider, useRouter } from 'expo-router';
import { Alert, Platform } from 'react-native';
import { useEffect, useRef, useState } from 'react';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';

import { migrateDatabase } from '@/data/database';
import { Screen } from '@/components/app/screen';
import { EmptyState, PrimaryButton } from '@/components/app/ui';
import { AppDataProvider, useAppData } from '@/providers/app-data-provider';

function NotificationNavigation() {
  const router = useRouter();

  const { loading, selectAquarium } = useAppData();
  const handled = useRef<string | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web' || loading) return;
    function handleResponse(response: Notifications.NotificationResponse | null) {
      const request = response?.notification.request;
      if (!request || request.content.data?.route !== '/tasks' || handled.current === request.identifier) return;
      handled.current = request.identifier;
      Notifications.clearLastNotificationResponse();
      const id = request.content.data.aquariumId;
      if (typeof id !== 'string') {
        router.push('/tasks');
        return;
      }
      void selectAquarium(id).then(() => router.push('/tasks')).catch(() => {
        Alert.alert('Reminder unavailable', 'Open the aquarium from Overview to check its tasks.');
      });
    }

    const subscription = Notifications.addNotificationResponseReceivedListener(handleResponse);
    handleResponse(Notifications.getLastNotificationResponse());
    return () => subscription.remove();
  }, [loading, router, selectAquarium]);

  return null;
}

const battleReefTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, primary: '#19BCEB', background: '#061522', card: '#0B2234', border: '#163B50', text: '#F3FAFD', notification: '#3BD49B' },
};

export default function RootLayout() {
  const [startupError, setStartupError] = useState<Error | null>(null);
  if (startupError) {
    return (
      <Screen title="Local data unavailable">
        <EmptyState
          icon="warning-outline"
          title="Could not open your aquarium records"
          body={startupError.message.includes('newer version')
            ? 'Update BattleReef to open this database. Keep the app installed to preserve local records.'
            : 'Check available device storage and try again. Keep the app installed to preserve local records.'}
          action={<PrimaryButton label="Try again" onPress={() => setStartupError(null)} />}
        />
      </Screen>
    );
  }
  return (
    <SQLiteProvider onError={(error) => queueMicrotask(() => setStartupError(error))} databaseName="battlereef.db" onInit={migrateDatabase}>
      <AppDataProvider>
        <ThemeProvider value={battleReefTheme}>
          <StatusBar style="light" />
          <NotificationNavigation />
          <Stack screenOptions={{ contentStyle: { backgroundColor: '#061522' }, headerStyle: { backgroundColor: '#0B2234' }, headerTintColor: '#F3FAFD', headerShadowVisible: false, headerBackButtonDisplayMode: 'minimal' }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Back' }} />
            <Stack.Screen name="aquarium/new" options={{ title: 'Add aquarium', presentation: 'modal' }} />
            <Stack.Screen name="reading/new" options={{ title: 'Log water test', presentation: 'modal' }} />
            <Stack.Screen name="task/new" options={{ title: 'Add task', presentation: 'modal' }} />
            <Stack.Screen name="event/new" options={{ title: 'Log activity', presentation: 'modal' }} />
            <Stack.Screen name="targets" options={{ title: 'Parameter targets' }} />
            <Stack.Screen name="analysis/change" options={{ title: 'What changed?' }} />
            <Stack.Screen name="analysis/trend" options={{ title: 'Parameter trend' }} />
            <Stack.Screen name="analysis/advisory" options={{ title: 'Advisory' }} />
            <Stack.Screen name="livestock/new" options={{ title: 'Add livestock', presentation: 'modal' }} />
            <Stack.Screen name="equipment/new" options={{ title: 'Add equipment', presentation: 'modal' }} />
            <Stack.Screen name="livestock/[id]" options={{ title: 'Livestock' }} />
            <Stack.Screen name="equipment/[id]" options={{ title: 'Equipment' }} />
            <Stack.Screen name="photos" options={{ title: 'Photos' }} />
            <Stack.Screen name="photo/new" options={{ title: 'Add photo', presentation: 'modal' }} />
            <Stack.Screen name="photo/compare" options={{ title: 'Compare photos' }} />
            <Stack.Screen name="photo/series" options={{ title: 'Visual history' }} />
            <Stack.Screen name="backup/restore" options={{ title: 'Restore backup' }} />
          </Stack>
        </ThemeProvider>
      </AppDataProvider>
    </SQLiteProvider>
  );
}
