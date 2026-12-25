import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth } from '../middleware/auth';

const router = Router();

const projectSchema = z.object({
  title:       z.string().min(1).max(100),
  category:    z.string().min(1).max(100),
  description: z.string().min(1).max(1000),
  tags:        z.array(z.string()),
  image:       z.string().url().optional().or(z.literal('')),
  liveLink:    z.string().url().optional().or(z.literal('')),
  githubLink:  z.string().url().optional().or(z.literal('')),
  featured:    z.boolean().optional(),
  order:       z.number().int().optional(),
});

// ─────────────────────────────────────────────
// GET /api/projects  (public — portfolio reads this)
// ─────────────────────────────────────────────
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  const projects = await prisma.project.findMany({
    orderBy: [{ featured: 'desc' }, { order: 'asc' }, { createdAt: 'desc' }],
  });
  res.json(projects);
});

// ─────────────────────────────────────────────
// GET /api/projects/:id  (public)
// ─────────────────────────────────────────────
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  const project = await prisma.project.findUnique({ where: { id: req.params.id } });
  if (!project) { res.status(404).json({ error: 'Project not found' }); return; }
  res.json(project);
});

// ─────────────────────────────────────────────
// POST /api/projects  (admin only)
// ─────────────────────────────────────────────
router.post('/', requireAuth, async (req: Request, res: Response): Promise<void> => {
  const result = projectSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Validation failed', details: result.error.flatten() });
    return;
  }
  const project = await prisma.project.create({ data: result.data });
  res.status(201).json(project);
});

// ─────────────────────────────────────────────
// PUT /api/projects/:id  (admin only)
// ─────────────────────────────────────────────
router.put('/:id', requireAuth, async (req: Request, res: Response): Promise<void> => {
  const result = projectSchema.partial().safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Validation failed', details: result.error.flatten() });
    return;
  }
  try {
    const project = await prisma.project.update({
      where: { id: req.params.id },
      data:  result.data,
    });
    res.json(project);
  } catch {
    res.status(404).json({ error: 'Project not found' });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/projects/:id  (admin only)
// ─────────────────────────────────────────────
router.delete('/:id', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    await prisma.project.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch {
    res.status(404).json({ error: 'Project not found' });
  }
});

export default router;
