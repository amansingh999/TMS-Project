import { beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app';
import { prisma } from '../../src/lib/prisma';
import { createTicketWithStatus, getSeededUsers } from '../helpers/fixtures';

const app = createApp();

describe('Ticket comments API', () => {
  let ticketId: string;
  let creatorId: string;

  beforeEach(async () => {
    const { creator } = await getSeededUsers(prisma);
    creatorId = creator.id;

    const ticket = await createTicketWithStatus(prisma, 'OPEN');
    ticketId = ticket.id;
  });

  it('creates a comment on a ticket', async () => {
    const response = await request(app)
      .post(`/api/tickets/${ticketId}/comments`)
      .send({
        message: 'Investigating the issue now.',
        createdById: creatorId,
      })
      .expect(201);

    expect(response.body.data.message).toBe('Investigating the issue now.');
    expect(response.body.data.ticketId).toBe(ticketId);
    expect(response.body.data.createdBy.id).toBe(creatorId);
  });

  it('lists comments for a ticket in chronological order', async () => {
    await request(app)
      .post(`/api/tickets/${ticketId}/comments`)
      .send({ message: 'First comment', createdById: creatorId })
      .expect(201);

    await request(app)
      .post(`/api/tickets/${ticketId}/comments`)
      .send({ message: 'Second comment', createdById: creatorId })
      .expect(201);

    const response = await request(app)
      .get(`/api/tickets/${ticketId}/comments`)
      .expect(200);

    expect(response.body.data).toHaveLength(2);
    expect(response.body.data[0].message).toBe('First comment');
    expect(response.body.data[1].message).toBe('Second comment');
  });

  it('returns 404 when listing comments for an unknown ticket', async () => {
    const response = await request(app)
      .get('/api/tickets/00000000-0000-0000-0000-000000000000/comments')
      .expect(404);

    expect(response.body.error.code).toBe('TICKET_NOT_FOUND');
  });

  it('returns 404 when creating a comment on an unknown ticket', async () => {
    const response = await request(app)
      .post('/api/tickets/00000000-0000-0000-0000-000000000000/comments')
      .send({ message: 'Hello', createdById: creatorId })
      .expect(404);

    expect(response.body.error.code).toBe('TICKET_NOT_FOUND');
  });

  it('returns 400 when createdById does not exist', async () => {
    const response = await request(app)
      .post(`/api/tickets/${ticketId}/comments`)
      .send({
        message: 'Hello',
        createdById: '00000000-0000-0000-0000-000000000000',
      })
      .expect(400);

    expect(response.body.error.code).toBe('INVALID_REFERENCE');
  });

  it('returns 400 when message is missing', async () => {
    const response = await request(app)
      .post(`/api/tickets/${ticketId}/comments`)
      .send({ createdById: creatorId })
      .expect(400);

    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });
});
