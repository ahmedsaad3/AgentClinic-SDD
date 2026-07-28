import Database from 'better-sqlite3';
import { db as defaultDb } from './db';
import type { Agent, AgentCreate } from './types';

export function getAll(db: Database.Database = defaultDb): Agent[] {
  return db.prepare('SELECT * FROM agents ORDER BY name').all() as Agent[];
}

export function getById(id: number, db: Database.Database = defaultDb): Agent | undefined {
  return db.prepare('SELECT * FROM agents WHERE id = ?').get(id) as Agent | undefined;
}

export function create(agent: AgentCreate, db: Database.Database = defaultDb): Agent {
  const result = db.prepare(
    'INSERT INTO agents (name, role, model) VALUES (?, ?, ?)'
  ).run(agent.name, agent.role, agent.model);
  return getById(result.lastInsertRowid as number, db)!;
}
