import { Router } from 'express';
import * as agentModel from '../models/agent';
import * as appointmentModel from '../models/appointment';

export const router = Router();

router.get('/', (_req, res) => {
  const agents = agentModel.getAll();
  res.render('layout', { title: res.locals.t('agents.list.title'), content: 'agents/list', agents });
});

router.get('/new', (_req, res) => {
  res.render('layout', { title: res.locals.t('agents.new.title'), content: 'agents/new' });
});

router.post('/', (req, res) => {
  const { name, role, model } = req.body;
  if (!name || !role || !model) {
    return res.status(400).send('All fields are required: name, role, model');
  }
  const agent = agentModel.create({ name, role, model });
  res.redirect(`/agents/${agent.id}`);
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const agent = agentModel.getById(id);
  if (!agent) {
    return res.status(404).send('Agent not found');
  }
  const appointments = appointmentModel.getByAgentId(id);
  res.render('layout', {
    title: `${agent.name} - ${res.locals.t('site.title')}`,
    content: 'agents/detail',
    agent,
    appointments,
  });
});
