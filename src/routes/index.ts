import { Router } from 'express';

export const router = Router();

router.get('/', (_req, res) => {
  res.render('index', { title: 'AgentClinic' });
});

router.get('/agents', (_req, res) => {
  res.render('stub', { title: 'Agents', page: 'Agents' });
});

router.get('/ailments', (_req, res) => {
  res.render('stub', { title: 'Ailments', page: 'Ailments' });
});

router.get('/therapies', (_req, res) => {
  res.render('stub', { title: 'Therapies', page: 'Therapies' });
});

router.get('/appointments', (_req, res) => {
  res.render('stub', { title: 'Appointments', page: 'Appointments' });
});
