import { Router } from 'express';
import * as appointmentModel from '../models/appointment';
import * as agentModel from '../models/agent';
import * as therapyModel from '../models/therapy';
import * as ailmentModel from '../models/ailment';
import { db } from '../models/db';
import type { Appointment } from '../models/types';

interface AppointmentRow extends Appointment {
  agent_name: string;
  therapy_name: string | null;
  ailment_name: string | null;
}

function getAppointmentsWithNames(): AppointmentRow[] {
  const rows = db.prepare(`
    SELECT
      a.id, a.agent_id, a.therapy_id, a.ailment_id,
      a.scheduled_at, a.status, a.notes, a.created_at,
      ag.name AS agent_name,
      t.name AS therapy_name,
      al.name AS ailment_name
    FROM appointments a
    JOIN agents ag ON a.agent_id = ag.id
    LEFT JOIN therapies t ON a.therapy_id = t.id
    LEFT JOIN ailments al ON a.ailment_id = al.id
    ORDER BY a.scheduled_at
  `).all() as AppointmentRow[];
  return rows;
}

export const router = Router();

router.get('/', (_req, res) => {
  const appointments = getAppointmentsWithNames();

  const grouped: Record<string, AppointmentRow[]> = {};
  for (const a of appointments) {
    if (!grouped[a.scheduled_at]) grouped[a.scheduled_at] = [];
    grouped[a.scheduled_at].push(a);
  }

  res.render('layout', {
    title: res.locals.t('appointments.list.title'),
    content: 'appointments/list',
    grouped,
  });
});

router.get('/new', (_req, res) => {
  const agents = agentModel.getAll();
  const therapies = therapyModel.getAll();
  const ailments = ailmentModel.getAll();
  res.render('layout', {
    title: res.locals.t('appointments.new.title'),
    content: 'appointments/new',
    agents,
    therapies,
    ailments,
  });
});

router.post('/', (req, res) => {
  const { agent_id, therapy_id, ailment_id, scheduled_at, notes } = req.body;
  if (!agent_id || !scheduled_at) {
    return res.status(400).send('Agent and date/time are required');
  }
  const appointment = appointmentModel.create({
    agent_id: parseInt(agent_id, 10),
    therapy_id: therapy_id ? parseInt(therapy_id, 10) : null,
    ailment_id: ailment_id ? parseInt(ailment_id, 10) : null,
    scheduled_at,
    notes: notes || null,
  });
  res.redirect('/appointments');
});

router.post('/:id/complete', (req, res) => {
  const id = parseInt(req.params.id, 10);
  appointmentModel.updateStatus(id, 'completed');
  res.redirect('/appointments');
});

router.post('/:id/cancel', (req, res) => {
  const id = parseInt(req.params.id, 10);
  appointmentModel.updateStatus(id, 'cancelled');
  res.redirect('/appointments');
});
