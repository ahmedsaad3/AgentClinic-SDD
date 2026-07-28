import Database from 'better-sqlite3';
import { db as defaultDb } from './db';
import type { Appointment, AppointmentCreate } from './types';

export function getAll(db: Database.Database = defaultDb): Appointment[] {
  return db.prepare('SELECT * FROM appointments ORDER BY scheduled_at').all() as Appointment[];
}

export function getById(id: number, db: Database.Database = defaultDb): Appointment | undefined {
  return db.prepare('SELECT * FROM appointments WHERE id = ?').get(id) as Appointment | undefined;
}

export function getByAgentId(agentId: number, db: Database.Database = defaultDb): Appointment[] {
  return db.prepare(
    'SELECT * FROM appointments WHERE agent_id = ? ORDER BY scheduled_at DESC'
  ).all(agentId) as Appointment[];
}

export function create(appointment: AppointmentCreate, db: Database.Database = defaultDb): Appointment {
  const result = db.prepare(
    'INSERT INTO appointments (agent_id, therapy_id, ailment_id, scheduled_at, notes) VALUES (?, ?, ?, ?, ?)'
  ).run(
    appointment.agent_id,
    appointment.therapy_id,
    appointment.ailment_id,
    appointment.scheduled_at,
    appointment.notes
  );
  return getById(result.lastInsertRowid as number, db)!;
}

export function updateStatus(
  id: number,
  status: 'completed' | 'cancelled',
  db: Database.Database = defaultDb
): Appointment | undefined {
  db.prepare('UPDATE appointments SET status = ? WHERE id = ?').run(status, id);
  return getById(id, db);
}
