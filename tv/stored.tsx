import { Platform } from 'react-native';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { migrateDatabase } from '@/data/database';
import Dashboard from './index';

function StoredDashboard() {
  return <Dashboard db={useSQLiteContext()} />;
}

export default function StoredApp() {
  // Run the same session-only keypad as tvOS for browser regression tests.
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.location.search === '?session') {
    return <Dashboard />;
  }
  return (
    <SQLiteProvider databaseName="tv-test.db" onInit={migrateDatabase}>
      <StoredDashboard />
    </SQLiteProvider>
  );
}
