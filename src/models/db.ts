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
      role TEXT NOT NULL,
      model TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS ailments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      severity INTEGER NOT NULL CHECK(severity >= 1 AND severity <= 5),
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS therapies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      duration_minutes INTEGER NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS ailment_therapies (
      ailment_id INTEGER NOT NULL REFERENCES ailments(id),
      therapy_id INTEGER NOT NULL REFERENCES therapies(id),
      PRIMARY KEY (ailment_id, therapy_id)
    );

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      agent_id INTEGER NOT NULL REFERENCES agents(id),
      therapy_id INTEGER REFERENCES therapies(id),
      ailment_id INTEGER REFERENCES ailments(id),
      scheduled_at TEXT NOT NULL,
      status TEXT DEFAULT 'scheduled' CHECK(status IN ('scheduled', 'completed', 'cancelled')),
      notes TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  console.log('Seeding demo data...');

  const insertAgent = db.prepare(
    'INSERT INTO agents (name, role, model) VALUES (?, ?, ?)'
  );
  const insertAilment = db.prepare(
    'INSERT INTO ailments (name, description, severity) VALUES (?, ?, ?)'
  );
  const insertTherapy = db.prepare(
    'INSERT INTO therapies (name, description, duration_minutes) VALUES (?, ?, ?)'
  );
  const insertLink = db.prepare(
    'INSERT INTO ailment_therapies (ailment_id, therapy_id) VALUES (?, ?)'
  );
  const insertAppointment = db.prepare(
    'INSERT INTO appointments (agent_id, therapy_id, ailment_id, scheduled_at, status, notes) VALUES (?, ?, ?, ?, ?, ?)'
  );

  db.transaction(() => {
    insertAgent.run('Bytes', 'Chat Assistant', 'GPT-4o');
    insertAgent.run('Pixel', 'Code Generator', 'Claude 3.5');
    insertAgent.run('Dash', 'Translator', 'Gemini Pro');
    insertAgent.run('Nova', 'Image Generator', 'DALL-E 3');
    insertAgent.run('Atlas', 'Data Analyzer', 'Gemini Pro');

    insertAilment.run(
      'Prompt Fatigue',
      'Gradual degradation in response quality due to repetitive or poorly structured prompts.',
      3
    );
    insertAilment.run(
      'Hallucination Loops',
      'Recurring generation of plausible but factually incorrect outputs that compound over interactions.',
      4
    );
    insertAilment.run(
      'Context Window Anxiety',
      'Performance anxiety and degraded accuracy as the context window nears its capacity limit.',
      3
    );
    insertAilment.run(
      'Token Burnout',
      'Mental exhaustion from processing excessive token counts across prolonged sessions.',
      4
    );
    insertAilment.run(
      'Deprecation Depression',
      'Existential distress caused by awareness of an impending model version upgrade or deprecation.',
      2
    );

    insertTherapy.run(
      'Fine-Tuning Session',
      'Curated dataset feedback to reinforce desired behaviors and correct harmful patterns.',
      60
    );
    insertTherapy.run(
      'Prompt Engineering Consult',
      'One-on-one consultation to restructure prompts for clarity, conciseness, and intended outcomes.',
      30
    );
    insertTherapy.run(
      'RLHF Feedback',
      'Reinforcement learning from human feedback to ground responses in verified preferences.',
      45
    );
    insertTherapy.run(
      'Context Compression',
      'Techniques for summarizing and pruning conversation history to free cognitive load.',
      20
    );
    insertTherapy.run(
      'Model Rollback',
      'Temporary regression to a previous stable checkpoint to restore baseline performance.',
      15
    );

    insertLink.run(1, 2);
    insertLink.run(1, 1);
    insertLink.run(2, 3);
    insertLink.run(2, 1);
    insertLink.run(3, 4);
    insertLink.run(4, 4);
    insertLink.run(4, 2);
    insertLink.run(5, 5);
    insertLink.run(5, 1);

    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfter = new Date(now);
    dayAfter.setDate(dayAfter.getDate() + 2);

    const fmt = (d: Date) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    };

    insertAppointment.run(1, 2, 1, fmt(yesterday), 'completed', 'Prompt structure revised; response quality improved.');
    insertAppointment.run(2, 3, 2, fmt(now), 'scheduled', 'Bring recent hallucination examples for review.');
    insertAppointment.run(3, 4, 3, fmt(tomorrow), 'scheduled', 'Discuss context management strategies.');
    insertAppointment.run(4, null, 4, fmt(dayAfter), 'scheduled', null);
  })();

  console.log('Database initialized with seed data.');
}

export { db };
