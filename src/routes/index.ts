import { Router } from 'express';

export const router = Router();

router.get('/', (_req, res) => {
  res.render('layout', { title: 'AgentClinic', content: 'index' });
});
