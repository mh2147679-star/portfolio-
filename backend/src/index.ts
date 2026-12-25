import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import contactRouter  from './routes/contact';
import projectsRouter from './routes/projects';
import skillsRouter   from './routes/skills';
import authRouter     from './routes/auth';

const app  = express();
const PORT = process.env.PORT ?? 5000;

// ── Middleware ──────────────────────────────────────────────
app.use(cors({
  origin: (origin, callback) => {
    // Allow all origins in production until frontend URL is set
    const allowed = [
      process.env.FRONTEND_URL,
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:5175',
      'https://portfolio-omega-brown-58.vercel.app',
    ].filter(Boolean) as string[];

    if (!origin || allowed.includes(origin) || process.env.NODE_ENV === 'production') {
      callback(null, true);
    } else {
      callback(new Error(`CORS blocked: ${origin}`));
    }
  },
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ──────────────────────────────────────────────────
app.use('/api/contact',  contactRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/skills',   skillsRouter);
app.use('/api/auth',     authRouter);

// ── Health check ────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', env: process.env.NODE_ENV, timestamp: new Date().toISOString() });
});

// ── 404 handler ─────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ── Start ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Portfolio API running on http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/api/health\n`);
});

export default app;
