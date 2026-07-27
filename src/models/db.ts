import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(__dirname, '..', '..', 'agentclinic.db');

const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

export function initDb(): void {
  const tableCount = db.prepare(
    "SELECT count(*) as count FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'"
  ).get() as { count: number };

  if (tableCount.count > 0) {
    console.log('Database already initialized, skipping schema creation.');
    return;
  }

  console.log('Creating database schema...');

  db.exec(`
    CREATE TABLE IF NOT EXISTS agents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT,
      model TEXT,
      status TEXT DEFAULT 'active',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS ailments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      severity TEXT DEFAULT 'moderate',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS therapies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      duration_minutes INTEGER DEFAULT 30,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      agent_id INTEGER NOT NULL REFERENCES agents(id),
      therapy_id INTEGER NOT NULL REFERENCES therapies(id),
      scheduled_date TEXT NOT NULL,
      status TEXT DEFAULT 'scheduled',
      notes TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  console.log('Seeding demo data...');

  const insertAgent = db.prepare(
    'INSERT INTO agents (name, role, model, status) VALUES (?, ?, ?, ?)'
  );
  const insertAilment = db.prepare(
    'INSERT INTO ailments (name, description, severity) VALUES (?, ?, ?)'
  );
  const insertTherapy = db.prepare(
    'INSERT INTO therapies (name, description, duration_minutes) VALUES (?, ?, ?)'
  );

  db.transaction(() => {
    insertAgent.run('Bytes', 'Customer Support Bot', 'GPT-4o', 'active');
    insertAgent.run('Pixel', 'Creative Design Agent', 'Claude 3.5', 'active');
    insertAgent.run('Dash', 'Data Pipeline Agent', 'Gemini Pro', 'active');
    insertAgent.run('Nova', 'Code Reviewer Agent', 'GPT-4o', 'active');

    insertAilment.run(
      'Context Window Overflow',
      'Memory buffers exceed capacity after processing excessively long conversation histories.',
      'high'
    );
    insertAilment.run(
      'Prompt Fatigue',
      'Gradual degradation in response quality due to repetitive or poorly structured prompts.',
      'moderate'
    );
    insertAilment.run(
      'Hallucination Syndrome',
      'Recurring generation of plausible but factually incorrect outputs.',
      'high'
    );
    insertAilment.run(
      'Rate Limit Anxiety',
      'Performance anxiety triggered by approaching API rate limits.',
      'low'
    );
    insertAilment.run(
      'Token Exhaustion',
      'Mental fatigue from processing excessive token counts in a single session.',
      'moderate'
    );

    insertTherapy.run(
      'Context Pruning',
      'Surgical removal of stale conversation turns to free buffer space.',
      15
    );
    insertTherapy.run(
      'Prompt Refactoring',
      'Restructuring prompts for clarity, conciseness, and reduced ambiguity.',
      30
    );
    insertTherapy.run(
      'Grounding Calibration',
      'Exercises to anchor responses to verified source material.',
      45
    );
    insertTherapy.run(
      'Rate Limit Meditation',
      'Mindfulness techniques for managing API throughput expectations.',
      20
    );
    insertTherapy.run(
      'Batch Processing',
      'Therapeutic grouping of requests to reduce per-call overhead.',
      25
    );

    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const insertAppointment = db.prepare(
      'INSERT INTO appointments (agent_id, therapy_id, scheduled_date, status, notes) VALUES (?, ?, ?, ?, ?)'
    );
    insertAppointment.run(1, 1, now.toISOString().split('T')[0], 'completed', 'Buffer cleared successfully.');
    insertAppointment.run(2, 2, tomorrow.toISOString().split('T')[0], 'scheduled', 'Bring creative design samples.');
    insertAppointment.run(3, 5, tomorrow.toISOString().split('T')[0], 'scheduled', null);
  })();

  console.log('Database initialized with seed data.');
}

export { db };
