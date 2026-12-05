import { Router, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import { createInquirySchema } from '../schemas/inquirySchema.js';
import { Inquiry } from '../models/Inquiry.js';

export const inquiriesRouter = Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many inquiry submissions. Please try again later.' },
});

inquiriesRouter.post('/', inquiryLimiter, async (req: Request, res: Response) => {
  const parsed = createInquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid inquiry submission.' });
    return;
  }

  try {
    const inquiry = await Inquiry.create(parsed.data);
    res.status(201).json({
      id: inquiry._id,
      message: 'Inquiry received successfully.',
    });
  } catch (err) {
    console.error('[Inquiry Error]', err instanceof Error ? err.message : 'Unknown error');
    res.status(500).json({ error: 'Unable to submit inquiry right now.' });
  }
});
