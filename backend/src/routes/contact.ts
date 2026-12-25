import { Router, Request, Response } from 'express';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth } from '../middleware/auth';

const router = Router();

// ── Validation schema ──
const contactSchema = z.object({
  name:    z.string().min(1, 'Name is required').max(100),
  email:   z.string().email('Invalid email address'),
  subject: z.string().min(1, 'Subject is required').max(200),
  message: z.string().min(2, 'Message must be at least 2 characters').max(5000),
});

// ── Nodemailer transporter ──
function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD,
    },
  });
}

// ─────────────────────────────────────────────
// POST /api/contact
// Public — anyone can submit the contact form
// ─────────────────────────────────────────────
router.post('/', async (req: Request, res: Response): Promise<void> => {
  // 1. Validate input
  const result = contactSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Validation failed', details: result.error.flatten() });
    return;
  }

  const { name, email, subject, message } = result.data;

  try {
    // 2. Save to database first — this always succeeds independently of email
    const saved = await prisma.message.create({
      data: { name, email, subject, message },
    });

    // 3. Send email notification — wrapped separately so a mail failure
    //    does NOT fail the whole request (message is already saved)
    try {
      const transporter = createTransporter();
      await transporter.sendMail({
      from:    `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to:      process.env.EMAIL_TO,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #8b5cf6;">New message from your portfolio</h2>
          <table style="width:100%; border-collapse: collapse;">
            <tr><td style="padding:8px; color:#666; width:80px;"><strong>Name</strong></td><td style="padding:8px;">${name}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:8px; color:#666;"><strong>Email</strong></td><td style="padding:8px;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding:8px; color:#666;"><strong>Subject</strong></td><td style="padding:8px;">${subject}</td></tr>
          </table>
          <div style="margin-top:16px; padding:16px; background:#f9f9f9; border-left:4px solid #8b5cf6; border-radius:4px;">
            <p style="margin:0; white-space:pre-wrap;">${message}</p>
          </div>
          <p style="color:#999; font-size:12px; margin-top:24px;">
            Sent via portfolio contact form • Reply directly to this email to respond to ${name}
          </p>
        </div>
      `,
    });

    // 4. Send confirmation email to the sender
      await transporter.sendMail({
        from:    `"Mohammed" <${process.env.EMAIL_USER}>`,
        to:      email,
        subject: `Got your message, ${name}! I'll be in touch soon.`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #8b5cf6;">Thanks for reaching out!</h2>
            <p>Hi ${name},</p>
            <p>I've received your message and will get back to you within 24–48 hours.</p>
            <div style="margin-top:16px; padding:16px; background:#f9f9f9; border-left:4px solid #8b5cf6; border-radius:4px;">
              <p style="margin:0; color:#666; font-size:14px;"><strong>Your message:</strong><br/>${message}</p>
            </div>
            <p style="margin-top:24px;">— Mohammed</p>
          </div>
        `,
      });
    } catch (mailErr) {
      // Email failed but message is already saved — log and continue
      console.error('Email notification failed (message was saved):', mailErr);
    }

    res.status(201).json({ success: true, id: saved.id });
  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
});

// ─────────────────────────────────────────────
// GET /api/contact  (admin only — view all messages)
// ─────────────────────────────────────────────
router.get('/', requireAuth, async (_req: Request, res: Response): Promise<void> => {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: 'desc' },
  });
  res.json(messages);
});

// ─────────────────────────────────────────────
// PATCH /api/contact/:id/read  (admin — mark as read)
// ─────────────────────────────────────────────
router.patch('/:id/read', requireAuth, async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const updated = await prisma.message.update({
      where: { id },
      data:  { read: true },
    });
    res.json(updated);
  } catch {
    res.status(404).json({ error: 'Message not found' });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/contact/:id  (admin — delete message)
// ─────────────────────────────────────────────
router.delete('/:id', requireAuth, async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    await prisma.message.delete({ where: { id } });
    res.json({ success: true });
  } catch {
    res.status(404).json({ error: 'Message not found' });
  }
});

export default router;
