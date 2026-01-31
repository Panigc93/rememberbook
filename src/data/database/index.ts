// Database configuration and initialization
// SQLite database setup will be implemented here
export { initializeDatabase, getDatabase, closeDatabase, resetDatabase } from './init';
export { migrations, applyMigrations, rollbackMigrations } from './migrations';
export * from './schema';
