import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    setupFiles: [path.resolve(__dirname, 'tests/integration/setup.ts')],
    fileParallelism: false,
    hookTimeout: 60000,
  },
});
