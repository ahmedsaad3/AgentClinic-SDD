import { Router } from 'express';
import { getAllDashboardData } from '../models/dashboard';

export const router = Router();

router.get('/', (_req, res) => {
  const data = getAllDashboardData();
  res.render('layout', {
    title: 'Dashboard - AgentClinic',
    content: 'dashboard/index',
    ...data,
  });
});
