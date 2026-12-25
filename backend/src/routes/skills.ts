import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth } from '../middleware/auth';

const router = Router();

const skillSchema = z.object({
  name:     z.string().min(1).max(50),
  icon:     z.string().min(1).max(10),
  level:    z.number().int().min(0).max(100),
  category: z.enum(['Frontend', 'Backend', 'Tools']),
  order:    z.number().int().optional(),
});

// GET /api/skills  (public)
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  const skills = await prisma.skill.findMany({
    orderBy: [{ category: 'asc' }, { order: 'asc' }],
  });
  res.json(skills);
});

// POST /api/skills  (admin)
router.post('/', requireAuth, async (req: Request, res: Response): Promise<void> => {
  const result = skillSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Validation failed', details: result.error.flatten() });
    return;
  }
  const skill = await prisma.skill.create({ data: result.data });
  res.status(201).json(skill);
});

// PUT /api/skills/:id  (admin)
router.put('/:id', requireAuth, async (req: Request, res: Response): Promise<void> => {
  const result = skillSchema.partial().safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Validation failed', details: result.error.flatten() });
    return;
  }
  try {
    const skill = await prisma.skill.update({ where: { id: req.params.id }, data: result.data });
    res.json(skill);
  } catch {
    res.status(404).json({ error: 'Skill not found' });
  }
});

// DELETE /api/skills/:id  (admin)
router.delete('/:id', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    await prisma.skill.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch {
    res.status(404).json({ error: 'Skill not found' });
  }
});

export default router;
