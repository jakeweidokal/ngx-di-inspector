import { noUnintentionalShadowingRule } from './rules/no-unintentional-shadowing.js';
import { flatRecommended } from './configs/flat-recommended.js';
import { legacyRecommended } from './configs/legacy-recommended.js';

const rules = {
  'no-unintentional-shadowing': noUnintentionalShadowingRule,
};

const plugin = {
  meta: {
    name: '@ngx-di-inspector/eslint-plugin',
    version: '0.1.0',
  },
  rules,
  configs: {
    recommended: legacyRecommended,
    'flat/recommended': {
      ...flatRecommended,
      plugins: {
        '@ngx-di-inspector': { rules },
      },
    },
  },
};

export default plugin;
export { rules, noUnintentionalShadowingRule };
