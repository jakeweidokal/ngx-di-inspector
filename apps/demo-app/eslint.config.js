import tseslint from 'typescript-eslint';
import ngxDiInspectorPlugin from '@ngx-di-inspector/eslint-plugin';

export default tseslint.config(
  {
    files: ['src/**/*.ts'],
    extends: [
      ...tseslint.configs.recommended,
    ],
    plugins: {
      '@ngx-di-inspector': ngxDiInspectorPlugin,
    },
    rules: {
      // Demo the ngx-di-inspector lint rule (configured as 'warn' so builds still succeed)
      '@ngx-di-inspector/no-unintentional-shadowing': 'warn',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
  {
    ignores: ['dist/**', 'node_modules/**', '.angular/**'],
  }
);
