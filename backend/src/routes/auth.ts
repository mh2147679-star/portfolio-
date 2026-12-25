import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

const loginSchema = z.object({
  email:    z.string().email(),
  password: z.string().min(6),
});

// ─────────────────────────────────────────────
// POST /api/auth/login
// Returns a JWT token if credentials are correct
// ─────────────────────────────────────────────
router.post('/login', async (req: Request, res: Response): Promise<void> => {
  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Invalid credentials format' });
    return;
  }

  const { email, password } = result.data;

  const admin = await prisma.admin.findUnique({ where: { email } });
  if (!admin) {
    // Don't reveal whether the email exists
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const passwordMatch = await bcrypt.compare(password, admin.passwordHash);
  if (!passwordMatch) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const signOptions: SignOptions = {
    expiresIn: (process.env.JWT_EXPIRES_IN ?? '7d') as SignOptions['expiresIn'],
  };

  const token = jwt.sign(
    { adminId: admin.id },
    process.env.JWT_SECRET as string,
    signOptions
  );

  res.json({ token, admin: { id: admin.id, email: admin.email } });
});

// ─────────────────────────────────────────────
// GET /api/auth/me  (verify token + return current admin)
// ─────────────────────────────────────────────
router.get('/me', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  const admin = await prisma.admin.findUnique({
    where:  { id: req.adminId },
    select: { id: true, email: true, createdAt: true },
  });
  if (!admin) { res.status(404).json({ error: 'Admin not found' }); return; }
  res.json(admin);
});

// ─────────────────────────────────────────────
// POST /api/auth/setup
// ONE-TIME route to create your admin account.
// DISABLE THIS after first use by removing it or adding an env flag.
// ─────────────────────────────────────────────
router.post('/setup', async (req: Request, res: Response): Promise<void> => {
  if (process.env.NODE_ENV === 'production') {
    res.status(403).json({ error: 'Setup is disabled in production' });
    return;
  }

  const existing = await prisma.admin.count();
  if (existing > 0) {
    res.status(409).json({ error: 'Admin already exists. Use /login.' });
    return;
  }

  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Provide a valid email and password (min 6 chars)' });
    return;
  }

  const { email, password } = result.data;
  const passwordHash = await bcrypt.hash(password, 12);

  const admin = await prisma.admin.create({
    data: { email, passwordHash },
    select: { id: true, email: true },
  });

  res.status(201).json({ success: true, admin });
});

export default router;
