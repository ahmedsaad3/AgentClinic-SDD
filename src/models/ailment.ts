import Database from 'better-sqlite3';
import { db as defaultDb } from './db';
import type { Ailment, AilmentCreate } from './types';

export function getAll(db: Database.Database = defaultDb): Ailment[] {
  return db.prepare('SELECT * FROM ailments ORDER BY name').all() as Ailment[];
}

export function getById(id: number, db: Database.Database = defaultDb): Ailment | undefined {
  return db.prepare('SELECT * FROM ailments WHERE id = ?').get(id) as Ailment | undefined;
}

export function create(ailment: AilmentCreate, db: Database.Database = defaultDb): Ailment {
  const result = db.prepare(
    'INSERT INTO ailments (name, description, severity) VALUES (?, ?, ?)'
  ).run(ailment.name, ailment.description, ailment.severity);
  return getById(result.lastInsertRowid as number, db)!;
}
