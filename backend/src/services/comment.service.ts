import { prisma } from '../lib/prisma';
import { badRequest } from '../errors/app-error';
import { getTicketById } from './ticket.service';
import { CreateCommentInput } from '../validators/comment.validator';

const commentInclude = {
  createdBy: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  },
};

async function assertUserExists(id: string, field: string): Promise<void> {
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!user) {
    throw badRequest(`${field} does not exist`, 'INVALID_REFERENCE', { field, id });
  }
}

export async function listCommentsByTicketId(ticketId: string) {
  await getTicketById(ticketId);

  return prisma.comment.findMany({
    where: { ticketId },
    orderBy: { createdAt: 'asc' },
    include: commentInclude,
  });
}

export async function createComment(ticketId: string, input: CreateCommentInput) {
  await getTicketById(ticketId);
  await assertUserExists(input.createdById, 'createdById');

  return prisma.comment.create({
    data: {
      ticketId,
      message: input.message,
      createdById: input.createdById,
    },
    include: commentInclude,
  });
}
