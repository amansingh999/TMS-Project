import { PrismaClient, TicketStatus } from '@prisma/client';

export async function getSeededUsers(prisma: PrismaClient) {
  const creator = await prisma.user.findFirst({
    where: { role: 'USER' },
  });
  const agent = await prisma.user.findFirst({
    where: { role: 'AGENT' },
  });

  if (!creator || !agent) {
    throw new Error('Seed users are missing. Run prisma db seed.');
  }

  return { creator, agent };
}

type CreateTicketOptions = {
  title?: string;
  description?: string;
  status?: TicketStatus;
};

export async function createTicketWithStatus(
  prisma: PrismaClient,
  status: TicketStatus,
  options: CreateTicketOptions = {}
) {
  const { creator, agent } = await getSeededUsers(prisma);

  return prisma.ticket.create({
    data: {
      title: options.title ?? 'Test ticket',
      description: options.description ?? 'Test description for status transition',
      status,
      createdById: creator.id,
      assignedToId: agent.id,
    },
  });
}
