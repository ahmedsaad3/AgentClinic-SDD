import { Router } from 'express';
import { getAllDashboardData } from '../models/dashboard';

export const router = Router();

router.get('/', (_req, res) => {
  const data = getAllDashboardData();
  res.render('layout', {
    title: res.locals.t('nav.dashboard'),
    content: 'dashboard/index',
    ...data,
  });
});
