import { Router } from 'express';
import * as therapyModel from '../models/therapy';
import * as ailmentTherapyModel from '../models/ailment_therapy';
import * as ailmentModel from '../models/ailment';

export const router = Router();

router.get('/', (_req, res) => {
  const therapies = therapyModel.getAll();
  res.render('layout', { title: res.locals.t('therapies.list.title'), content: 'therapies/list', therapies });
});

router.get('/new', (_req, res) => {
  res.render('layout', { title: res.locals.t('therapies.new.title'), content: 'therapies/new' });
});

router.post('/', (req, res) => {
  const { name, description, duration_minutes } = req.body;
  if (!name || !description || !duration_minutes) {
    return res.status(400).send('All fields are required: name, description, duration_minutes');
  }
  const therapy = therapyModel.create({
    name,
    description,
    duration_minutes: parseInt(duration_minutes, 10),
  });
  res.redirect(`/therapies/${therapy.id}`);
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const therapy = therapyModel.getById(id);
  if (!therapy) {
    return res.status(404).send('Therapy not found');
  }
  const ailments = ailmentTherapyModel.getAilmentsForTherapy(id);
  const allAilments = ailmentModel.getAll();
  res.render('layout', {
    title: `${therapy.name} - ${res.locals.t('site.title')}`,
    content: 'therapies/detail',
    therapy,
    ailments,
    allAilments,
  });
});

router.post('/:id/ailments', (req, res) => {
  const therapyId = parseInt(req.params.id, 10);
  const ailmentId = parseInt(req.body.ailment_id, 10);
  if (!ailmentId) {
    return res.status(400).send('An ailment must be selected');
  }
  ailmentTherapyModel.link(ailmentId, therapyId);
  res.redirect(`/therapies/${therapyId}`);
});
