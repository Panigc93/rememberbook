// Database schema definition
export const DATABASE_NAME = 'tellmystory.db';
export const DATABASE_VERSION = 2;

// SQL statements for creating tables
export const CREATE_TABLES = {
  projects: `
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      language TEXT NOT NULL,
      user_id TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `,
  questions: `
    CREATE TABLE IF NOT EXISTS questions (
      id TEXT PRIMARY KEY NOT NULL,
      project_id TEXT,
      section TEXT NOT NULL,
      text TEXT NOT NULL,
      order_num INTEGER NOT NULL,
      language TEXT NOT NULL,
      type TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    );
  `,
  answers: `
    CREATE TABLE IF NOT EXISTS answers (
      id TEXT PRIMARY KEY NOT NULL,
      project_id TEXT NOT NULL,
      question_id TEXT NOT NULL,
      text TEXT,
      event_date INTEGER,
      author TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
    );
  `,
  multimedia: `
    CREATE TABLE IF NOT EXISTS multimedia (
      id TEXT PRIMARY KEY NOT NULL,
      answer_id TEXT NOT NULL,
      type TEXT NOT NULL,
      path TEXT NOT NULL,
      title TEXT,
      thumbnail_path TEXT,
      duration INTEGER,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (answer_id) REFERENCES answers(id) ON DELETE CASCADE
    );
  `,
  users: `
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY NOT NULL,
      email TEXT,
      name TEXT,
      provider TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      last_sync_at INTEGER
    );
  `,
  licenses: `
    CREATE TABLE IF NOT EXISTS licenses (
      id TEXT PRIMARY KEY NOT NULL,
      user_id TEXT,
      status TEXT NOT NULL,
      trial_start_date INTEGER,
      trial_end_date INTEGER,
      purchase_date INTEGER,
      book_qr_code TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `,
  settings: `
    CREATE TABLE IF NOT EXISTS settings (
      id TEXT PRIMARY KEY NOT NULL,
      language TEXT NOT NULL,
      theme TEXT NOT NULL,
      accent_color TEXT NOT NULL,
      notifications_enabled INTEGER NOT NULL DEFAULT 0,
      notification_days TEXT NOT NULL,
      notification_time TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `,
};

// Index creation for performance
export const CREATE_INDEXES = {
  projects_user_id: `
    CREATE INDEX IF NOT EXISTS idx_projects_user_id 
    ON projects(user_id);
  `,
  questions_project_id: `
    CREATE INDEX IF NOT EXISTS idx_questions_project_id 
    ON questions(project_id);
  `,
  questions_section: `
    CREATE INDEX IF NOT EXISTS idx_questions_section 
    ON questions(section);
  `,
  questions_type: `
    CREATE INDEX IF NOT EXISTS idx_questions_type 
    ON questions(type);
  `,
  answers_project_id: `
    CREATE INDEX IF NOT EXISTS idx_answers_project_id 
    ON answers(project_id);
  `,
  answers_question_id: `
    CREATE INDEX IF NOT EXISTS idx_answers_question_id 
    ON answers(question_id);
  `,
  multimedia_answer_id: `
    CREATE INDEX IF NOT EXISTS idx_multimedia_answer_id 
    ON multimedia(answer_id);
  `,
};
