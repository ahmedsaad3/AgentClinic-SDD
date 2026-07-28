import Database from 'better-sqlite3';
import { db as defaultDb } from './db';
import type { Therapy, Ailment } from './types';

export function link(ailmentId: number, therapyId: number, db: Database.Database = defaultDb): void {
  db.prepare(
    'INSERT OR IGNORE INTO ailment_therapies (ailment_id, therapy_id) VALUES (?, ?)'
  ).run(ailmentId, therapyId);
}

export function getTherapiesForAilment(ailmentId: number, db: Database.Database = defaultDb): Therapy[] {
  return db.prepare(`
    SELECT t.* FROM therapies t
    JOIN ailment_therapies at ON t.id = at.therapy_id
    WHERE at.ailment_id = ?
    ORDER BY t.name
  `).all(ailmentId) as Therapy[];
}

export function getAilmentsForTherapy(therapyId: number, db: Database.Database = defaultDb): Ailment[] {
  return db.prepare(`
    SELECT a.* FROM ailments a
    JOIN ailment_therapies at ON a.id = at.ailment_id
    WHERE at.therapy_id = ?
    ORDER BY a.name
  `).all(therapyId) as Ailment[];
}
