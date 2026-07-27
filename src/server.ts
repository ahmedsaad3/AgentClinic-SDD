import express from 'express';
import path from 'path';
import { initDb } from './models/db';
import { router } from './routes/index';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', router);

initDb();

app.listen(PORT, () => {
  console.log(`AgentClinic server running on http://localhost:${PORT}`);
});
