import { defineConfig } from 'vitest/config';

export default defineConfig({
  // index.html лежит в src, собранный проект кладём в dist рядом с package.json
  root: 'src',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  test: {
    environment: 'jsdom',
    include: ['**/*.test.ts'],
  },
});
