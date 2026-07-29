import express from 'express';
import path from 'path';
import { initDb } from './models/db';
import { router } from './routes/index';
import { router as agentsRouter } from './routes/agents';
import { router as ailmentsRouter } from './routes/ailments';
import { router as therapiesRouter } from './routes/therapies';
import { router as appointmentsRouter } from './routes/appointments';
import { router as dashboardRouter } from './routes/dashboard';
import { i18nMiddleware } from './middleware/i18n';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(i18nMiddleware);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', router);
app.use('/agents', agentsRouter);
app.use('/ailments', ailmentsRouter);
app.use('/therapies', therapiesRouter);
app.use('/appointments', appointmentsRouter);
app.use('/dashboard', dashboardRouter);

initDb();

app.listen(PORT, () => {
  console.log(`AgentClinic server running on http://localhost:${PORT}`);
});
