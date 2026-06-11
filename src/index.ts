import express from 'express';
import cors from 'cors';
import path from 'path';
import heroRoutes from './routes/hero.routes';
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use('/images', express.static(path.join(__dirname, '../public/images')));

// Mapeo de Endpoints globales
app.use('/api/heroes', heroRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('<h1>🚀 API Profesional Multi-Módulo en línea</h1>');
});

app.listen(port, () => {
  console.log(`🧠 API Profesional MVC (Postgres) escuchando en http://localhost:${port}`);
});