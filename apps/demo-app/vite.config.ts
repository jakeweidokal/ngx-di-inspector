import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';

export default defineConfig({
  plugins: [
    angular(),
  ],
  resolve: {
    mainFields: ['module'],
    alias: {
      '@ngx-di-inspector/core': resolve(__dirname, '../../packages/core/src/index.ts'),
      '@ngx-di-inspector/eslint-plugin': resolve(__dirname, '../../packages/eslint-plugin/src/index.ts'),
    },
  },
  server: {
    port: 4200,
  },
});
