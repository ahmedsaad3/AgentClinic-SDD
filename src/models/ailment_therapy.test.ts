import { describe, it, expect, beforeEach } from 'vitest';
import Database from 'better-sqlite3';
import { link, getTherapiesForAilment, getAilmentsForTherapy } from './ailment_therapy';

function setupDb() {
  const db = new Database(':memory:');
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE ailments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      severity INTEGER NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE therapies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      duration_minutes INTEGER NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE ailment_therapies (
      ailment_id INTEGER NOT NULL REFERENCES ailments(id),
      therapy_id INTEGER NOT NULL REFERENCES therapies(id),
      PRIMARY KEY (ailment_id, therapy_id)
    );
  `);
  db.prepare('INSERT INTO ailments (name, description, severity) VALUES (?, ?, ?)').run('Prompt Fatigue', 'Degradation', 3);
  db.prepare('INSERT INTO ailments (name, description, severity) VALUES (?, ?, ?)').run('Hallucination Loops', 'Incorrect', 4);
  db.prepare('INSERT INTO therapies (name, description, duration_minutes) VALUES (?, ?, ?)').run('Prompt Engineering', 'Restructure', 30);
  db.prepare('INSERT INTO therapies (name, description, duration_minutes) VALUES (?, ?, ?)').run('RLHF Feedback', 'Human feedback', 45);
  db.prepare('INSERT INTO therapies (name, description, duration_minutes) VALUES (?, ?, ?)').run('Fine-Tuning', 'Dataset', 60);
  return db;
}

describe('Ailment-Therapy linking', () => {
  let db: Database.Database;

  beforeEach(() => {
    db = setupDb();
  });

  describe('link', () => {
    it('creates a link between an ailment and a therapy', () => {
      link(1, 1, db);
      const therapies = getTherapiesForAilment(1, db);
      expect(therapies).toHaveLength(1);
      expect(therapies[0].name).toBe('Prompt Engineering');
    });

    it('is idempotent — duplicate links are ignored', () => {
      link(1, 1, db);
      link(1, 1, db);
      expect(getTherapiesForAilment(1, db)).toHaveLength(1);
    });
  });

  describe('getTherapiesForAilment', () => {
    it('returns empty when no therapies are linked', () => {
      expect(getTherapiesForAilment(1, db)).toEqual([]);
    });

    it('returns all linked therapies', () => {
      link(1, 1, db);
      link(1, 2, db);
      const therapies = getTherapiesForAilment(1, db);
      expect(therapies).toHaveLength(2);
    });

    it('does not return therapies linked to other ailments', () => {
      link(1, 1, db);
      link(2, 2, db);
      const therapies = getTherapiesForAilment(2, db);
      expect(therapies).toHaveLength(1);
      expect(therapies[0].name).toBe('RLHF Feedback');
    });
  });

  describe('getAilmentsForTherapy', () => {
    it('returns empty when no ailments are linked', () => {
      expect(getAilmentsForTherapy(1, db)).toEqual([]);
    });

    it('returns all linked ailments', () => {
      link(1, 1, db);
      link(2, 1, db);
      const ailments = getAilmentsForTherapy(1, db);
      expect(ailments).toHaveLength(2);
    });

    it('does not return ailments linked to other therapies', () => {
      link(1, 1, db);
      link(2, 3, db);
      const ailments = getAilmentsForTherapy(3, db);
      expect(ailments).toHaveLength(1);
      expect(ailments[0].name).toBe('Hallucination Loops');
    });
  });
});
