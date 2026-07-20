import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

const users = [
  {
    name: 'Alice Admin',
    email: 'alice.admin@tms.local',
    role: Role.ADMIN,
  },
  {
    name: 'Bob Agent',
    email: 'bob.agent@tms.local',
    role: Role.AGENT,
  },
  {
    name: 'Carol Agent',
    email: 'carol.agent@tms.local',
    role: Role.AGENT,
  },
  {
    name: 'Dave User',
    email: 'dave.user@tms.local',
    role: Role.USER,
  },
  {
    name: 'Eve User',
    email: 'eve.user@tms.local',
    role: Role.USER,
  },
];

async function main() {
  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: user,
      create: user,
    });
  }

  console.log(`Seeded ${users.length} users.`);
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
