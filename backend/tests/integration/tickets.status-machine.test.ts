import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app';
import { prisma } from '../../src/lib/prisma';
import { createTicketWithStatus } from '../helpers/fixtures';

const app = createApp();

const validTransitions = [
  ['OPEN', 'IN_PROGRESS'],
  ['OPEN', 'CANCELLED'],
  ['IN_PROGRESS', 'RESOLVED'],
  ['IN_PROGRESS', 'CANCELLED'],
  ['RESOLVED', 'CLOSED'],
] as const;

const invalidTransitions = [
  ['OPEN', 'CLOSED'],
  ['OPEN', 'RESOLVED'],
  ['OPEN', 'OPEN'],
  ['IN_PROGRESS', 'OPEN'],
  ['IN_PROGRESS', 'CLOSED'],
  ['RESOLVED', 'IN_PROGRESS'],
  ['RESOLVED', 'CANCELLED'],
  ['RESOLVED', 'RESOLVED'],
  ['CLOSED', 'OPEN'],
  ['CLOSED', 'IN_PROGRESS'],
  ['CLOSED', 'RESOLVED'],
  ['CANCELLED', 'OPEN'],
  ['CANCELLED', 'IN_PROGRESS'],
  ['CANCELLED', 'RESOLVED'],
] as const;

describe('Ticket status state machine', () => {
  describe('valid transitions', () => {
    it.each(validTransitions)('allows %s -> %s', async (from, to) => {
      const ticket = await createTicketWithStatus(prisma, from);

      const response = await request(app)
        .patch(`/api/tickets/${ticket.id}/status`)
        .send({ status: to })
        .expect(200);

      expect(response.body.data.status).toBe(to);

      const updated = await prisma.ticket.findUnique({ where: { id: ticket.id } });
      expect(updated?.status).toBe(to);
    });
  });

  describe('invalid transitions', () => {
    it.each(invalidTransitions)('rejects %s -> %s with 422', async (from, to) => {
      const ticket = await createTicketWithStatus(prisma, from);

      const response = await request(app)
        .patch(`/api/tickets/${ticket.id}/status`)
        .send({ status: to })
        .expect(422);

      expect(response.body.error.code).toBe('INVALID_STATUS_TRANSITION');
      expect(response.body.error.details).toEqual({ from, to });

      const unchanged = await prisma.ticket.findUnique({ where: { id: ticket.id } });
      expect(unchanged?.status).toBe(from);
    });
  });

  it('returns 404 when the ticket does not exist', async () => {
    const response = await request(app)
      .patch('/api/tickets/00000000-0000-0000-0000-000000000000/status')
      .send({ status: 'IN_PROGRESS' })
      .expect(404);

    expect(response.body.error.code).toBe('TICKET_NOT_FOUND');
  });

  it('returns 400 for an invalid status value', async () => {
    const ticket = await createTicketWithStatus(prisma, 'OPEN');

    const response = await request(app)
      .patch(`/api/tickets/${ticket.id}/status`)
      .send({ status: 'INVALID' })
      .expect(400);

    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('returns 400 when status is missing', async () => {
    const ticket = await createTicketWithStatus(prisma, 'OPEN');

    const response = await request(app)
      .patch(`/api/tickets/${ticket.id}/status`)
      .send({})
      .expect(400);

    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });
});
