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
  // Example migration structure
  // {
  //   version: 2,
  //   name: 'add_user_avatar',
  //   up: async (db: SQLite.SQLiteDatabase) => {
  //     await db.execAsync('ALTER TABLE users ADD COLUMN avatar TEXT;');
  //   },
  //   down: async (db: SQLite.SQLiteDatabase) => {
  //     // SQLite doesn't support DROP COLUMN, so we'd need to recreate the table
  //   },
  // },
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
