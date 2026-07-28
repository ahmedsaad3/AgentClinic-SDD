import { describe, it, expect, beforeEach } from 'vitest';
import Database from 'better-sqlite3';
import { getAll, getById, getByAgentId, create, updateStatus } from './appointment';
import type { AppointmentCreate } from './types';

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
    CREATE TABLE appointments (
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
  db.prepare('INSERT INTO agents (name, role, model) VALUES (?, ?, ?)').run('Bytes', 'Chat Assistant', 'GPT-4o');
  db.prepare('INSERT INTO agents (name, role, model) VALUES (?, ?, ?)').run('Pixel', 'Code Generator', 'Claude 3.5');
  db.prepare('INSERT INTO ailments (name, description, severity) VALUES (?, ?, ?)').run('Prompt Fatigue', 'Degradation', 3);
  db.prepare('INSERT INTO therapies (name, description, duration_minutes) VALUES (?, ?, ?)').run('Prompt Engineering', 'Restructure', 30);
  return db;
}

function seedAppointments(db: Database.Database) {
  db.prepare('INSERT INTO appointments (agent_id, therapy_id, ailment_id, scheduled_at, status, notes) VALUES (?, ?, ?, ?, ?, ?)')
    .run(1, 1, 1, '2026-08-01', 'scheduled', 'First appointment');
  db.prepare('INSERT INTO appointments (agent_id, therapy_id, ailment_id, scheduled_at, status, notes) VALUES (?, ?, ?, ?, ?, ?)')
    .run(1, null, null, '2026-07-15', 'completed', 'Checkup');
  db.prepare('INSERT INTO appointments (agent_id, therapy_id, ailment_id, scheduled_at, status, notes) VALUES (?, ?, ?, ?, ?, ?)')
    .run(2, null, 1, '2026-09-01', 'scheduled', null);
}

describe('Appointment model', () => {
  let db: Database.Database;

  beforeEach(() => {
    db = setupDb();
  });

  describe('getAll', () => {
    it('returns an empty array when no appointments exist', () => {
      expect(getAll(db)).toEqual([]);
    });

    it('returns all appointments ordered by scheduled_at', () => {
      seedAppointments(db);
      const appointments = getAll(db);
      expect(appointments).toHaveLength(3);
      expect(appointments[0].scheduled_at).toBe('2026-07-15');
      expect(appointments[2].scheduled_at).toBe('2026-09-01');
    });
  });

  describe('getById', () => {
    it('returns undefined for a non-existent appointment', () => {
      expect(getById(999, db)).toBeUndefined();
    });

    it('returns the appointment with the given id', () => {
      seedAppointments(db);
      const appt = getById(1, db);
      expect(appt).toBeDefined();
      expect(appt!.agent_id).toBe(1);
      expect(appt!.status).toBe('scheduled');
    });
  });

  describe('getByAgentId', () => {
    it('returns empty when agent has no appointments', () => {
      expect(getByAgentId(999, db)).toEqual([]);
    });

    it('returns all appointments for an agent ordered by date desc', () => {
      seedAppointments(db);
      const appts = getByAgentId(1, db);
      expect(appts).toHaveLength(2);
      expect(appts[0].scheduled_at).toBe('2026-08-01');
      expect(appts[1].scheduled_at).toBe('2026-07-15');
    });
  });

  describe('create', () => {
    it('creates an appointment with all fields', () => {
      const input: AppointmentCreate = {
        agent_id: 1,
        therapy_id: 1,
        ailment_id: 1,
        scheduled_at: '2026-10-01',
        notes: 'Test notes',
      };
      const appt = create(input, db);
      expect(appt.id).toBe(1);
      expect(appt.agent_id).toBe(1);
      expect(appt.therapy_id).toBe(1);
      expect(appt.ailment_id).toBe(1);
      expect(appt.scheduled_at).toBe('2026-10-01');
      expect(appt.status).toBe('scheduled');
      expect(appt.notes).toBe('Test notes');
    });

    it('creates an appointment with nullable fields as null', () => {
      const input: AppointmentCreate = {
        agent_id: 1,
        therapy_id: null,
        ailment_id: null,
        scheduled_at: '2026-10-01',
        notes: null,
      };
      const appt = create(input, db);
      expect(appt.therapy_id).toBeNull();
      expect(appt.ailment_id).toBeNull();
      expect(appt.notes).toBeNull();
    });
  });

  describe('updateStatus', () => {
    it('updates status to completed', () => {
      seedAppointments(db);
      const updated = updateStatus(1, 'completed', db);
      expect(updated!.status).toBe('completed');
    });

    it('updates status to cancelled', () => {
      seedAppointments(db);
      const updated = updateStatus(1, 'cancelled', db);
      expect(updated!.status).toBe('cancelled');
    });

    it('returns undefined for non-existent appointment', () => {
      expect(updateStatus(999, 'completed', db)).toBeUndefined();
    });
  });
});
