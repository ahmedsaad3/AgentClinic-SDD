import Database from 'better-sqlite3';
import { db as defaultDb } from './db';
import type { Therapy, TherapyCreate } from './types';

export function getAll(db: Database.Database = defaultDb): Therapy[] {
  return db.prepare('SELECT * FROM therapies ORDER BY name').all() as Therapy[];
}

export function getById(id: number, db: Database.Database = defaultDb): Therapy | undefined {
  return db.prepare('SELECT * FROM therapies WHERE id = ?').get(id) as Therapy | undefined;
}

export function create(therapy: TherapyCreate, db: Database.Database = defaultDb): Therapy {
  const result = db.prepare(
    'INSERT INTO therapies (name, description, duration_minutes) VALUES (?, ?, ?)'
  ).run(therapy.name, therapy.description, therapy.duration_minutes);
  return getById(result.lastInsertRowid as number, db)!;
}
