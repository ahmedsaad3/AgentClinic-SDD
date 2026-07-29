import { Router } from 'express';
import * as ailmentModel from '../models/ailment';
import * as therapyModel from '../models/therapy';
import * as ailmentTherapyModel from '../models/ailment_therapy';

export const router = Router();

router.get('/', (_req, res) => {
  const ailments = ailmentModel.getAll();
  res.render('layout', { title: res.locals.t('ailments.list.title'), content: 'ailments/list', ailments });
});

router.get('/new', (_req, res) => {
  res.render('layout', { title: res.locals.t('ailments.new.title'), content: 'ailments/new' });
});

router.post('/', (req, res) => {
  const { name, description, severity } = req.body;
  if (!name || !description || !severity) {
    return res.status(400).send('All fields are required: name, description, severity');
  }
  const ailment = ailmentModel.create({
    name,
    description,
    severity: parseInt(severity, 10),
  });
  res.redirect(`/ailments/${ailment.id}`);
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const ailment = ailmentModel.getById(id);
  if (!ailment) {
    return res.status(404).send('Ailment not found');
  }
  const therapies = ailmentTherapyModel.getTherapiesForAilment(id);
  const allTherapies = therapyModel.getAll();
  res.render('layout', {
    title: `${ailment.name} - ${res.locals.t('site.title')}`,
    content: 'ailments/detail',
    ailment,
    therapies,
    allTherapies,
  });
});

router.post('/:id/therapies', (req, res) => {
  const ailmentId = parseInt(req.params.id, 10);
  const therapyId = parseInt(req.body.therapy_id, 10);
  if (!therapyId) {
    return res.status(400).send('A therapy must be selected');
  }
  ailmentTherapyModel.link(ailmentId, therapyId);
  res.redirect(`/ailments/${ailmentId}`);
});
