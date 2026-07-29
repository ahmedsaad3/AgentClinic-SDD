import Database from 'better-sqlite3';
import { db as defaultDb } from './db';

export interface DashboardCounts {
  agents: number;
  ailments: number;
  therapies: number;
  appointments: number;
}

export interface AppointmentStats {
  today: number;
  upcoming: number;
  completed: number;
  cancelled: number;
}

export interface SeverityDistribution {
  severity: number;
  count: number;
}

export interface TopItem {
  id: number;
  name: string;
  count: number;
}

export interface AgentWellness {
  id: number;
  name: string;
  role: string;
  model: string;
  ailmentCount: number;
  totalAppointments: number;
  lastAppointmentDate: string | null;
}

export interface DashboardData {
  counts: DashboardCounts;
  appointmentStats: AppointmentStats;
  severityDistribution: SeverityDistribution[];
  topAilments: TopItem[];
  topTherapies: TopItem[];
  recentActivity: Array<{
    id: number;
    agent_name: string;
    ailment_name: string | null;
    therapy_name: string | null;
    status: string;
    scheduled_at: string;
  }>;
  agentWellness: AgentWellness[];
}

export function getCounts(db: Database.Database = defaultDb): DashboardCounts {
  const agentCount = (db.prepare('SELECT count(*) as count FROM agents').get() as { count: number }).count;
  const ailmentCount = (db.prepare('SELECT count(*) as count FROM ailments').get() as { count: number }).count;
  const therapyCount = (db.prepare('SELECT count(*) as count FROM therapies').get() as { count: number }).count;
  const apptCount = (db.prepare('SELECT count(*) as count FROM appointments').get() as { count: number }).count;

  return {
    agents: agentCount,
    ailments: ailmentCount,
    therapies: therapyCount,
    appointments: apptCount,
  };
}

export function getAppointmentStats(db: Database.Database = defaultDb): AppointmentStats {
  const today = new Date().toISOString().split('T')[0];

  const todayCount = (db.prepare(
    "SELECT count(*) as count FROM appointments WHERE scheduled_at = ?"
  ).get(today) as { count: number }).count;

  const upcomingCount = (db.prepare(
    "SELECT count(*) as count FROM appointments WHERE scheduled_at > ? AND status = 'scheduled'"
  ).get(today) as { count: number }).count;

  const completedCount = (db.prepare(
    "SELECT count(*) as count FROM appointments WHERE status = 'completed'"
  ).get() as { count: number }).count;

  const cancelledCount = (db.prepare(
    "SELECT count(*) as count FROM appointments WHERE status = 'cancelled'"
  ).get() as { count: number }).count;

  return {
    today: todayCount,
    upcoming: upcomingCount,
    completed: completedCount,
    cancelled: cancelledCount,
  };
}

export function getSeverityDistribution(db: Database.Database = defaultDb): SeverityDistribution[] {
  return db.prepare(`
    SELECT a.severity, count(DISTINCT app.agent_id) as count
    FROM appointments app
    JOIN ailments a ON app.ailment_id = a.id
    GROUP BY a.severity
    ORDER BY a.severity
  `).all() as SeverityDistribution[];
}

export function getTopAilments(db: Database.Database = defaultDb): TopItem[] {
  return db.prepare(`
    SELECT al.id, al.name, count(DISTINCT app.agent_id) as count
    FROM appointments app
    JOIN ailments al ON app.ailment_id = al.id
    GROUP BY al.id
    ORDER BY count DESC
    LIMIT 5
  `).all() as TopItem[];
}

export function getTopTherapies(db: Database.Database = defaultDb): TopItem[] {
  return db.prepare(`
    SELECT t.id, t.name, count(app.id) as count
    FROM appointments app
    JOIN therapies t ON app.therapy_id = t.id
    GROUP BY t.id
    ORDER BY count DESC
    LIMIT 5
  `).all() as TopItem[];
}

export function getRecentActivity(
  db: Database.Database = defaultDb
): Array<{
  id: number;
  agent_name: string;
  ailment_name: string | null;
  therapy_name: string | null;
  status: string;
  scheduled_at: string;
}> {
  return db.prepare(`
    SELECT
      app.id, ag.name AS agent_name,
      al.name AS ailment_name, t.name AS therapy_name,
      app.status, app.scheduled_at
    FROM appointments app
    JOIN agents ag ON app.agent_id = ag.id
    LEFT JOIN ailments al ON app.ailment_id = al.id
    LEFT JOIN therapies t ON app.therapy_id = t.id
    ORDER BY app.created_at DESC
    LIMIT 10
  `).all() as Array<{
    id: number;
    agent_name: string;
    ailment_name: string | null;
    therapy_name: string | null;
    status: string;
    scheduled_at: string;
  }>;
}

export function getAgentWellness(db: Database.Database = defaultDb): AgentWellness[] {
  return db.prepare(`
    SELECT
      ag.id, ag.name, ag.role, ag.model,
      count(DISTINCT app.ailment_id) AS ailmentCount,
      count(app.id) AS totalAppointments,
      max(app.scheduled_at) AS lastAppointmentDate
    FROM agents ag
    LEFT JOIN appointments app ON ag.id = app.agent_id
    GROUP BY ag.id
    ORDER BY ag.name
  `).all() as AgentWellness[];
}

export function getAllDashboardData(db: Database.Database = defaultDb): DashboardData {
  return {
    counts: getCounts(db),
    appointmentStats: getAppointmentStats(db),
    severityDistribution: getSeverityDistribution(db),
    topAilments: getTopAilments(db),
    topTherapies: getTopTherapies(db),
    recentActivity: getRecentActivity(db),
    agentWellness: getAgentWellness(db),
  };
}
