import { describe, it, expect, beforeEach } from 'vitest';
import Database from 'better-sqlite3';
import { getAll, getById, create } from './therapy';
import type { TherapyCreate } from './types';

function setupDb() {
  const db = new Database(':memory:');
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE therapies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      duration_minutes INTEGER NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
  return db;
}

function seedTherapies(db: Database.Database) {
  db.prepare('INSERT INTO therapies (name, description, duration_minutes) VALUES (?, ?, ?)').run('Fine-Tuning Session', 'Dataset feedback', 60);
  db.prepare('INSERT INTO therapies (name, description, duration_minutes) VALUES (?, ?, ?)').run('RLHF Feedback', 'Human feedback', 45);
}

describe('Therapy model', () => {
  let db: Database.Database;

  beforeEach(() => {
    db = setupDb();
  });

  describe('getAll', () => {
    it('returns an empty array when no therapies exist', () => {
      expect(getAll(db)).toEqual([]);
    });

    it('returns all therapies ordered by name', () => {
      seedTherapies(db);
      const therapies = getAll(db);
      expect(therapies).toHaveLength(2);
      expect(therapies[0].name).toBe('Fine-Tuning Session');
      expect(therapies[1].name).toBe('RLHF Feedback');
    });
  });

  describe('getById', () => {
    it('returns undefined for a non-existent therapy', () => {
      expect(getById(999, db)).toBeUndefined();
    });

    it('returns the therapy with the given id', () => {
      seedTherapies(db);
      const therapy = getById(2, db);
      expect(therapy).toBeDefined();
      expect(therapy!.name).toBe('RLHF Feedback');
      expect(therapy!.duration_minutes).toBe(45);
    });
  });

  describe('create', () => {
    it('creates and returns a new therapy', () => {
      const input: TherapyCreate = { name: 'Context Compression', description: 'Prune history', duration_minutes: 20 };
      const therapy = create(input, db);

      expect(therapy.id).toBe(1);
      expect(therapy.name).toBe('Context Compression');
      expect(therapy.duration_minutes).toBe(20);
      expect(therapy.created_at).toBeTruthy();
    });

    it('persists the therapy to the database', () => {
      const input: TherapyCreate = { name: 'Context Compression', description: 'Prune history', duration_minutes: 20 };
      create(input, db);
      expect(getAll(db)).toHaveLength(1);
    });
  });
});
