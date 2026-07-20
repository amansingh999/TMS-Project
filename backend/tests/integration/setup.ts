import path from 'path';
import { execSync } from 'child_process';
import { beforeAll, beforeEach } from 'vitest';

const backendRoot = path.resolve(__dirname, '../..');
const testDbPath = path.join(backendRoot, 'test.db');

process.env.DATABASE_URL = `file:${testDbPath}`;
process.env.NODE_ENV = 'test';
process.env.CORS_ORIGIN = 'http://localhost:5173';

let isInitialized = false;

beforeAll(() => {
  if (isInitialized) {
    return;
  }

  execSync('npx prisma migrate deploy', {
    cwd: backendRoot,
    env: process.env,
    stdio: 'pipe',
  });

  execSync('npx tsx prisma/seed.ts', {
    cwd: backendRoot,
    env: process.env,
    stdio: 'pipe',
  });

  isInitialized = true;
});

beforeEach(async () => {
  const { prisma } = await import('../../src/lib/prisma');
  await prisma.comment.deleteMany();
  await prisma.ticket.deleteMany();
});
