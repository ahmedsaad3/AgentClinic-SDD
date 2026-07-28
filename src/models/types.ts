export interface Agent {
  id: number;
  name: string;
  role: string;
  model: string;
  created_at: string;
}

export interface AgentCreate {
  name: string;
  role: string;
  model: string;
}

export interface Ailment {
  id: number;
  name: string;
  description: string;
  severity: number;
  created_at: string;
}

export interface AilmentCreate {
  name: string;
  description: string;
  severity: number;
}

export interface Therapy {
  id: number;
  name: string;
  description: string;
  duration_minutes: number;
  created_at: string;
}

export interface TherapyCreate {
  name: string;
  description: string;
  duration_minutes: number;
}

export interface Appointment {
  id: number;
  agent_id: number;
  therapy_id: number | null;
  ailment_id: number | null;
  scheduled_at: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes: string | null;
  created_at: string;
}

export interface AppointmentCreate {
  agent_id: number;
  therapy_id: number | null;
  ailment_id: number | null;
  scheduled_at: string;
  notes: string | null;
}
