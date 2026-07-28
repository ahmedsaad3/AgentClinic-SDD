import { Router } from 'express';

export const router = Router();

router.get('/', (_req, res) => {
  res.render('layout', { title: 'AgentClinic', content: 'index' });
});

router.get('/agents', (_req, res) => {
  res.render('layout', { title: 'Agents', content: 'stub', page: 'Agents' });
});

router.get('/ailments', (_req, res) => {
  res.render('layout', { title: 'Ailments', content: 'stub', page: 'Ailments' });
});

router.get('/therapies', (_req, res) => {
  res.render('layout', { title: 'Therapies', content: 'stub', page: 'Therapies' });
});

router.get('/appointments', (_req, res) => {
  res.render('layout', { title: 'Appointments', content: 'stub', page: 'Appointments' });
});
