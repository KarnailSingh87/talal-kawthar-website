import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { createApp } from '../src/app.js';
import { Inquiry } from '../src/models/Inquiry.js';

describe('POST /api/inquiries', () => {
  const app = createApp();

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('creates an inquiry with valid input (201)', async () => {
    vi.spyOn(mongoose.connection, 'readyState', 'get').mockReturnValue(1);
    vi.spyOn(Inquiry, 'create').mockResolvedValueOnce({ _id: 'mock-id-123' } as never);

    const res = await request(app).post('/api/inquiries').send({
      name: 'Ravi Sharma',
      email: 'ravi@example.com',
      phone: '+91-9811001100',
      serviceInterest: 'Mechanical & Pipeline Works',
      message: 'Looking for ASME 6G welding certification batch details.',
    });

    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      id: 'mock-id-123',
      message: 'Inquiry received successfully.',
    });
  });

  it('rejects NoSQL injection payloads (400)', async () => {
    const res = await request(app)
      .post('/api/inquiries')
      .send({
        name: { $ne: '' },
        email: 'attacker@example.com',
        phone: '+91-9811001100',
        serviceInterest: 'General Inquiry',
        message: 'Testing NoSQL injection payload.',
      });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid inquiry submission.' });
  });

  it('rejects unexpected extra fields via strict schema (400)', async () => {
    const res = await request(app).post('/api/inquiries').send({
      name: 'Test User',
      email: 'test@example.com',
      phone: '+91-9811001100',
      serviceInterest: 'General Inquiry',
      message: 'Valid message content here.',
      isAdmin: true,
    });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid inquiry submission.' });
  });
});
