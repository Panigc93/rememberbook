import { Platform } from 'react-native';
import { CREATE_TABLES, CREATE_INDEXES, DATABASE_NAME, DATABASE_VERSION } from './schema';
import { migrations } from './migrations';

// Conditional import for SQLite - only import on native platforms
let SQLite: any = null;
if (Platform.OS !== 'web') {
  SQLite = require('expo-sqlite');
}

let db: any = null;

/**
 * Initialize the database connection and create tables
 */
export const initializeDatabase = async (): Promise<any> => {
  // SQLite is not supported on web
  if (Platform.OS === 'web') {
    console.warn('SQLite is not supported on web. Database features are disabled.');
    return null;
  }

  if (db) {
    return db;
  }

  try {
    // Open database connection
    db = await SQLite.openDatabaseAsync(DATABASE_NAME);

    console.log('Database opened successfully');

    // Enable foreign keys
    await db.execAsync('PRAGMA foreign_keys = ON;');

    // Create tables
    await createTables(db);

    // Create indexes
    await createIndexes(db);

    // Check and run migrations if needed
    await runMigrations(db);

    console.log('Database initialized successfully');

    return db;
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

/**
 * Get the current database instance
 */
export const getDatabase = (): any => {
  if (Platform.OS === 'web') {
    console.warn('Database not available on web');
    return null;
  }
  if (!db) {
    throw new Error('Database not initialized. Call initializeDatabase first.');
  }
  return db;
};

/**
 * Create all tables
 */
const createTables = async (database: any): Promise<void> => {
  try {
    const tableStatements = Object.values(CREATE_TABLES).join('\n');
    await database.execAsync(tableStatements);
    console.log('All tables created successfully');
  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  }
};

/**
 * Create all indexes
 */
const createIndexes = async (database: any): Promise<void> => {
  try {
    const indexStatements = Object.values(CREATE_INDEXES).join('\n');
    await database.execAsync(indexStatements);
    console.log('All indexes created successfully');
  } catch (error) {
    console.error('Error creating indexes:', error);
    throw error;
  }
};

/**
 * Run database migrations
 */
const runMigrations = async (database: any): Promise<void> => {
  try {
    // Get current database version
    const result = await database.getFirstAsync<{ user_version: number }>(
      'PRAGMA user_version;'
    );
    const currentVersion = result?.user_version || 0;

    console.log(`Current database version: ${currentVersion}`);

    if (currentVersion < DATABASE_VERSION) {
      console.log(`Migrating database from version ${currentVersion} to ${DATABASE_VERSION}`);

      // Apply pending migrations
      const pendingMigrations = migrations.filter(
        (m) => m.version > currentVersion && m.version <= DATABASE_VERSION
      );

      for (const migration of pendingMigrations) {
        console.log(`Applying migration: ${migration.name} (v${migration.version})`);
        await migration.up(database);
      }

      // Update version
      await database.execAsync(`PRAGMA user_version = ${DATABASE_VERSION};`);
      console.log('Database migration completed');
    }

    // HOTFIX: Ensure title column exists in multimedia table
    const columnCheck = await database.getFirstAsync(
      "SELECT COUNT(*) as count FROM pragma_table_info('multimedia') WHERE name='title'"
    );
    
    if (columnCheck && columnCheck.count === 0) {
      console.log('[HOTFIX] Adding missing title column to multimedia table');
      await database.execAsync('ALTER TABLE multimedia ADD COLUMN title TEXT;');
      console.log('[HOTFIX] Title column added successfully');
    }
  } catch (error) {
    console.error('Error running migrations:', error);
    throw error;
  }
};

/**
 * Close the database connection
 */
export const closeDatabase = async (): Promise<void> => {
  if (db) {
    await db.closeAsync();
    db = null;
    console.log('Database closed');
  }
};

/**
 * Reset the database (for development/testing)
 */
export const resetDatabase = async (): Promise<void> => {
  if (db) {
    await db.closeAsync();
  }

  // Delete and reinitialize
  await SQLite.deleteDatabaseAsync(DATABASE_NAME);
  db = null;
  console.log('Database reset');

  await initializeDatabase();
};
