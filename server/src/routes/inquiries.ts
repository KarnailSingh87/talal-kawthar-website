import { Router, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import { createInquirySchema } from '../schemas/inquirySchema.js';
import { Inquiry } from '../models/Inquiry.js';
import { connectDb } from '../db.js';

export const inquiriesRouter = Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many inquiry submissions. Please try again later.' },
});

async function sendInquiryEmail(data: {
  name: string;
  email: string;
  phone: string;
  serviceInterest: string;
  message: string;
}) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.NOTIFY_EMAIL || 'karnailsingh1083@gmail.com';

  if (!host || !user || !pass) {
    console.warn('[Mail] SMTP credentials not configured; skipping email send.');
    return false;
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT) || 465,
    secure: (Number(process.env.SMTP_PORT) || 465) === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Talal Kawthar Website" <${user}>`,
    to,
    replyTo: data.email,
    subject: `New Website Inquiry: ${data.serviceInterest}`,
    text: [
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Service: ${data.serviceInterest}`,
      '',
      'Message:',
      data.message,
    ].join('\n'),
  });
  return true;
}

inquiriesRouter.post('/', inquiryLimiter, async (req: Request, res: Response) => {
  const parsed = createInquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid inquiry submission.' });
    return;
  }

  try {
    await connectDb();
    let inquiryId = 'local-inquiry';
    if (mongoose.connection.readyState === 1) {
      const inquiry = await Inquiry.create(parsed.data);
      inquiryId = String(inquiry._id);
    } else {
      console.warn('[DB] MongoDB not connected; inquiry not persisted to DB.');
    }

    await sendInquiryEmail(parsed.data);

    res.status(201).json({
      id: inquiryId,
      message: 'Inquiry received successfully.',
    });
  } catch (err) {
    console.error('[Inquiry Error]', err instanceof Error ? err.message : 'Unknown error');
    res.status(500).json({ error: 'Unable to submit inquiry right now.' });
  }
});
