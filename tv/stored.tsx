import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { migrateDatabase } from '@/data/database';
import Dashboard from './index';

function StoredDashboard() {
  return <Dashboard db={useSQLiteContext()} />;
}

export default function StoredApp() {
  return (
    <SQLiteProvider databaseName="tv-test.db" onInit={migrateDatabase}>
      <StoredDashboard />
    </SQLiteProvider>
  );
}
