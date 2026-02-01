import { Platform } from 'react-native';

// Conditional import for SQLite - only import on native platforms
let SQLite: any = null;
if (Platform.OS !== 'web') {
  SQLite = require('expo-sqlite');
}

export type Migration = {
  version: number;
  name: string;
  up: (db: any) => Promise<void>;
  down: (db: any) => Promise<void>;
};

/**
 * Database migrations
 * Add new migrations here as the schema evolves
 */
export const migrations: Migration[] = [
  {
    version: 2,
    name: 'add_multimedia_title',
    up: async (db: any) => {
      // Check if column already exists
      const result = await db.getFirstAsync(
        "SELECT COUNT(*) as count FROM pragma_table_info('multimedia') WHERE name='title'"
      );
      
      if (result && result.count === 0) {
        await db.execAsync('ALTER TABLE multimedia ADD COLUMN title TEXT;');
        console.log('[Migration] Added title column to multimedia table');
      } else {
        console.log('[Migration] Title column already exists in multimedia table');
      }
    },
    down: async (db: any) => {
      // SQLite doesn't support DROP COLUMN easily
      // Would need to recreate table without the column
    },
  },
];

/**
 * Apply pending migrations
 */
export const applyMigrations = async (
  db: SQLite.SQLiteDatabase,
  currentVersion: number,
  targetVersion: number
): Promise<void> => {
  const pendingMigrations = migrations.filter(
    (m) => m.version > currentVersion && m.version <= targetVersion
  );

  for (const migration of pendingMigrations) {
    console.log(`Applying migration: ${migration.name} (v${migration.version})`);
    await migration.up(db);
  }
};

/**
 * Rollback migrations
 */
export const rollbackMigrations = async (
  db: SQLite.SQLiteDatabase,
  currentVersion: number,
  targetVersion: number
): Promise<void> => {
  const migrationsToRollback = migrations
    .filter((m) => m.version <= currentVersion && m.version > targetVersion)
    .reverse();

  for (const migration of migrationsToRollback) {
    console.log(`Rolling back migration: ${migration.name} (v${migration.version})`);
    await migration.down(db);
  }
};
