import { describe, it, expect, beforeEach } from 'vitest';
import Database from 'better-sqlite3';
import { getAll, getById, create } from './ailment';
import type { AilmentCreate } from './types';

function setupDb() {
  const db = new Database(':memory:');
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE ailments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      severity INTEGER NOT NULL CHECK(severity >= 1 AND severity <= 5),
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
  return db;
}

function seedAilments(db: Database.Database) {
  db.prepare('INSERT INTO ailments (name, description, severity) VALUES (?, ?, ?)').run('Prompt Fatigue', 'Gradual degradation', 3);
  db.prepare('INSERT INTO ailments (name, description, severity) VALUES (?, ?, ?)').run('Hallucination Loops', 'Incorrect outputs', 4);
}

describe('Ailment model', () => {
  let db: Database.Database;

  beforeEach(() => {
    db = setupDb();
  });

  describe('getAll', () => {
    it('returns an empty array when no ailments exist', () => {
      expect(getAll(db)).toEqual([]);
    });

    it('returns all ailments ordered by name', () => {
      seedAilments(db);
      const ailments = getAll(db);
      expect(ailments).toHaveLength(2);
      expect(ailments[0].name).toBe('Hallucination Loops');
      expect(ailments[1].name).toBe('Prompt Fatigue');
    });
  });

  describe('getById', () => {
    it('returns undefined for a non-existent ailment', () => {
      expect(getById(999, db)).toBeUndefined();
    });

    it('returns the ailment with the given id', () => {
      seedAilments(db);
      const ailment = getById(1, db);
      expect(ailment).toBeDefined();
      expect(ailment!.name).toBe('Prompt Fatigue');
      expect(ailment!.severity).toBe(3);
    });
  });

  describe('create', () => {
    it('creates and returns a new ailment', () => {
      const input: AilmentCreate = { name: 'Token Burnout', description: 'Exhaustion from tokens', severity: 4 };
      const ailment = create(input, db);

      expect(ailment.id).toBe(1);
      expect(ailment.name).toBe('Token Burnout');
      expect(ailment.severity).toBe(4);
      expect(ailment.created_at).toBeTruthy();
    });

    it('persists the ailment to the database', () => {
      const input: AilmentCreate = { name: 'Token Burnout', description: 'Exhaustion from tokens', severity: 4 };
      create(input, db);
      expect(getAll(db)).toHaveLength(1);
    });
  });
});
