import { beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app';
import { prisma } from '../../src/lib/prisma';
import { createTicketWithStatus } from '../helpers/fixtures';

const app = createApp();

describe('Ticket search and filter API', () => {
  beforeEach(async () => {
    await createTicketWithStatus(prisma, 'OPEN', {
      title: 'Login failure after reset',
      description: 'User cannot access dashboard',
    });
    await createTicketWithStatus(prisma, 'IN_PROGRESS', {
      title: 'Printer offline',
      description: 'Office printer needs restart',
    });
    await createTicketWithStatus(prisma, 'RESOLVED', {
      title: 'VPN connection issue',
      description: 'Remote login failure resolved',
    });
  });

  it('filters tickets by status', async () => {
    const response = await request(app).get('/api/tickets?status=OPEN').expect(200);

    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].status).toBe('OPEN');
    expect(response.body.data[0].title).toBe('Login failure after reset');
  });

  it('searches tickets by keyword in title', async () => {
    const response = await request(app).get('/api/tickets?q=printer').expect(200);

    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe('Printer offline');
  });

  it('searches tickets by keyword in description', async () => {
    const response = await request(app).get('/api/tickets?q=dashboard').expect(200);

    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe('Login failure after reset');
  });

  it('combines status filter and keyword search', async () => {
    const response = await request(app)
      .get('/api/tickets?status=RESOLVED&q=login')
      .expect(200);

    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe('VPN connection issue');
  });

  it('returns an empty list when no tickets match', async () => {
    const response = await request(app).get('/api/tickets?q=nonexistent-keyword').expect(200);

    expect(response.body.data).toHaveLength(0);
  });

  it('returns 400 for an invalid status filter', async () => {
    const response = await request(app).get('/api/tickets?status=INVALID').expect(400);

    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('returns 400 for an empty search query', async () => {
    const response = await request(app).get('/api/tickets?q=').expect(400);

    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });
});
