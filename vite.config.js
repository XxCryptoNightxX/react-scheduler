import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

export default defineConfig({
  plugins: [react()],
  base: './',
  server: { host: '127.0.0.1' },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/**/*.test.{js,jsx}'],
          environment: 'jsdom',
          globals: true,
          setupFiles: './src/setupTests.js',
          restoreMocks: true,
        },
      },
      {
        extends: true,
        plugins: [storybookTest({
          configDir: fileURLToPath(new URL('./.storybook', import.meta.url)),
          storybookScript: 'npm run storybook',
          storybookUrl: 'http://127.0.0.1:9009',
        })],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
