import { describe, it, expect, beforeEach } from 'vitest';
import Database from 'better-sqlite3';
import { getAll, getById, create } from './agent';
import type { AgentCreate } from './types';

function setupDb() {
  const db = new Database(':memory:');
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE agents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      model TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
  return db;
}

function seedAgents(db: Database.Database) {
  db.prepare('INSERT INTO agents (name, role, model) VALUES (?, ?, ?)').run('Bytes', 'Chat Assistant', 'GPT-4o');
  db.prepare('INSERT INTO agents (name, role, model) VALUES (?, ?, ?)').run('Pixel', 'Code Generator', 'Claude 3.5');
  db.prepare('INSERT INTO agents (name, role, model) VALUES (?, ?, ?)').run('Dash', 'Translator', 'Gemini Pro');
}

describe('Agent model', () => {
  let db: Database.Database;

  beforeEach(() => {
    db = setupDb();
  });

  describe('getAll', () => {
    it('returns an empty array when no agents exist', () => {
      expect(getAll(db)).toEqual([]);
    });

    it('returns all agents ordered by name', () => {
      seedAgents(db);
      const agents = getAll(db);
      expect(agents).toHaveLength(3);
      expect(agents[0].name).toBe('Bytes');
      expect(agents[1].name).toBe('Dash');
      expect(agents[2].name).toBe('Pixel');
    });
  });

  describe('getById', () => {
    it('returns undefined for a non-existent agent', () => {
      expect(getById(999, db)).toBeUndefined();
    });

    it('returns the agent with the given id', () => {
      seedAgents(db);
      const agent = getById(2, db);
      expect(agent).toBeDefined();
      expect(agent!.name).toBe('Pixel');
      expect(agent!.role).toBe('Code Generator');
    });
  });

  describe('create', () => {
    it('creates and returns a new agent', () => {
      const input: AgentCreate = { name: 'Nova', role: 'Image Generator', model: 'DALL-E 3' };
      const agent = create(input, db);

      expect(agent.id).toBe(1);
      expect(agent.name).toBe('Nova');
      expect(agent.role).toBe('Image Generator');
      expect(agent.model).toBe('DALL-E 3');
      expect(agent.created_at).toBeTruthy();
    });

    it('persists the agent to the database', () => {
      const input: AgentCreate = { name: 'Nova', role: 'Image Generator', model: 'DALL-E 3' };
      create(input, db);
      expect(getAll(db)).toHaveLength(1);
    });
  });
});
