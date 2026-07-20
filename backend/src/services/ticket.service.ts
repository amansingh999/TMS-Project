import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { badRequest, notFound } from '../errors/app-error';
import {
  CreateTicketInput,
  ListTicketsQuery,
  UpdateTicketInput,
  UpdateTicketStatusInput,
} from '../validators/ticket.validator';
import { assertValidTransition } from './status-machine';

const ticketInclude = {
  createdBy: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  },
  assignedTo: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  },
} satisfies Prisma.TicketInclude;

async function assertUserExists(id: string, field: string): Promise<void> {
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!user) {
    throw badRequest(`${field} does not exist`, 'INVALID_REFERENCE', { field, id });
  }
}

export async function listTickets(filters: ListTicketsQuery = {}) {
  const where: Prisma.TicketWhereInput = {};

  if (filters.status) {
    where.status = filters.status;
  }

  if (filters.q) {
    where.OR = [
      { title: { contains: filters.q } },
      { description: { contains: filters.q } },
    ];
  }

  return prisma.ticket.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: ticketInclude,
  });
}

export async function getTicketById(id: string) {
  const ticket = await prisma.ticket.findUnique({
    where: { id },
    include: ticketInclude,
  });

  if (!ticket) {
    throw notFound('Ticket not found', 'TICKET_NOT_FOUND');
  }

  return ticket;
}

export async function createTicket(input: CreateTicketInput) {
  await assertUserExists(input.createdById, 'createdById');

  if (input.assignedToId) {
    await assertUserExists(input.assignedToId, 'assignedToId');
  }

  return prisma.ticket.create({
    data: {
      title: input.title,
      description: input.description,
      priority: input.priority,
      createdById: input.createdById,
      assignedToId: input.assignedToId ?? null,
    },
    include: ticketInclude,
  });
}

export async function updateTicket(id: string, input: UpdateTicketInput) {
  await getTicketById(id);

  if (input.assignedToId) {
    await assertUserExists(input.assignedToId, 'assignedToId');
  }

  return prisma.ticket.update({
    where: { id },
    data: {
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      ...(input.priority !== undefined ? { priority: input.priority } : {}),
      ...(input.assignedToId !== undefined ? { assignedToId: input.assignedToId } : {}),
    },
    include: ticketInclude,
  });
}

export async function updateTicketStatus(id: string, input: UpdateTicketStatusInput) {
  const ticket = await getTicketById(id);
  assertValidTransition(ticket.status, input.status);

  return prisma.ticket.update({
    where: { id },
    data: { status: input.status },
    include: ticketInclude,
  });
}
