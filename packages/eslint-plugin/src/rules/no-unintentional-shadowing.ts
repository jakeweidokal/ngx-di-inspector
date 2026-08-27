import { ESLintUtils, TSESTree } from '@typescript-eslint/utils';

export interface RuleOptions {
  servicePatterns?: string[];
  exemptTokens?: string[];
}

const createRule = ESLintUtils.RuleCreator(
  name => `https://github.com/jakeweidokal/ngx-di-inspector/tree/main/packages/eslint-plugin`
);

export const noUnintentionalShadowingRule = createRule<[RuleOptions?], 'unintentionalShadow' | 'suggestProvideShadowed'>({
  name: 'no-unintentional-shadowing',
  meta: {
    type: 'problem',
    docs: {
      description:
        'Disallow unintentional re-provisioning of root services in component, directive, and route providers',
    },
    fixable: 'code',
    hasSuggestions: true,
    schema: [
      {
        type: 'object',
        properties: {
          servicePatterns: {
            type: 'array',
            items: { type: 'string' },
          },
          exemptTokens: {
            type: 'array',
            items: { type: 'string' },
          },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      unintentionalShadow:
        '"{{ token }}" is an application singleton. Providing it directly in {{ target }}.providers creates an accidental child shadow. If intentional, wrap with provideShadowed({{ token }}, { reason: "..." }) or remove it.',
      suggestProvideShadowed: 'Wrap with provideShadowed({{ token }}, { reason: "..." })',
    },
  },
  defaultOptions: [
    {
      servicePatterns: ['.*Service$', '.*Client$', '.*Api$'],
      exemptTokens: [],
    },
  ],
  create(context, [options]) {
    const serviceRegexes = (options?.servicePatterns || ['.*Service$', '.*Client$', '.*Api$']).map(
      p => new RegExp(p)
    );
    const exemptSet = new Set(options?.exemptTokens || []);

    function isServiceToken(name: string): boolean {
      if (exemptSet.has(name)) return false;
      return serviceRegexes.some(r => r.test(name));
    }

    function checkProviderElements(
      elements: TSESTree.Expression[],
      targetName: string,
      scopeType: 'component' | 'route'
    ) {
      const reasonPlaceholder =
        scopeType === 'route'
          ? 'Intentional route-scoped instance'
          : 'Intentional component-scoped instance';

      for (const element of elements) {
        // Direct identifier: providers: [LoggerService]
        if (element.type === TSESTree.AST_NODE_TYPES.Identifier) {
          const tokenName = element.name;
          if (isServiceToken(tokenName)) {
            context.report({
              node: element,
              messageId: 'unintentionalShadow',
              data: {
                token: tokenName,
                target: targetName,
              },
              fix(fixer) {
                return fixer.replaceText(
                  element,
                  `provideShadowed(${tokenName}, { reason: '${reasonPlaceholder}' })`
                );
              },
              suggest: [
                {
                  messageId: 'suggestProvideShadowed',
                  data: { token: tokenName },
                  fix(fixer) {
                    return fixer.replaceText(
                      element,
                      `provideShadowed(${tokenName}, { reason: '${reasonPlaceholder}' })`
                    );
                  },
                },
              ],
            });
          }
        }

        // Direct object provider: { provide: LoggerService, useClass: LoggerService }
        if (element.type === TSESTree.AST_NODE_TYPES.ObjectExpression) {
          const provideProp = element.properties.find(
            (p): p is TSESTree.Property =>
              p.type === TSESTree.AST_NODE_TYPES.Property &&
              p.key.type === TSESTree.AST_NODE_TYPES.Identifier &&
              p.key.name === 'provide'
          );

          if (
            provideProp &&
            provideProp.value.type === TSESTree.AST_NODE_TYPES.Identifier
          ) {
            const tokenName = provideProp.value.name;
            if (isServiceToken(tokenName)) {
              context.report({
                node: element,
                messageId: 'unintentionalShadow',
                data: {
                  token: tokenName,
                  target: targetName,
                },
                suggest: [
                  {
                    messageId: 'suggestProvideShadowed',
                    data: { token: tokenName },
                    fix(fixer) {
                      return fixer.replaceText(
                        element,
                        `provideShadowed(${tokenName}, { reason: '${reasonPlaceholder}' })`
                      );
                    },
                  },
                ],
              });
            }
          }
        }

        // Call expression: check if it's already provideShadowed(...)
        if (element.type === TSESTree.AST_NODE_TYPES.CallExpression) {
          const callee = element.callee;
          if (
            callee.type === TSESTree.AST_NODE_TYPES.Identifier &&
            callee.name === 'provideShadowed'
          ) {
            // Valid! Intentional shadowing declared.
            continue;
          }
        }
      }
    }

    return {
      // 1. Check @Component / @Directive decorators
      ClassDeclaration(node) {
        if (!node.decorators) return;

        const compDecorator = node.decorators.find(dec => {
          if (dec.expression.type !== TSESTree.AST_NODE_TYPES.CallExpression) return false;
          const callee = dec.expression.callee;
          return (
            callee.type === TSESTree.AST_NODE_TYPES.Identifier &&
            (callee.name === 'Component' || callee.name === 'Directive')
          );
        });

        if (!compDecorator || compDecorator.expression.type !== TSESTree.AST_NODE_TYPES.CallExpression) {
          return;
        }

        const args = compDecorator.expression.arguments;
        if (args.length === 0 || args[0].type !== TSESTree.AST_NODE_TYPES.ObjectExpression) {
          return;
        }

        const metadataObj = args[0];
        const className = node.id?.name || 'Component';

        for (const prop of metadataObj.properties) {
          if (
            prop.type === TSESTree.AST_NODE_TYPES.Property &&
            prop.key.type === TSESTree.AST_NODE_TYPES.Identifier &&
            (prop.key.name === 'providers' || prop.key.name === 'viewProviders') &&
            prop.value.type === TSESTree.AST_NODE_TYPES.ArrayExpression
          ) {
            const elements = prop.value.elements.filter(
              (el): el is TSESTree.Expression => el !== null && el.type !== TSESTree.AST_NODE_TYPES.SpreadElement
            );
            checkProviderElements(elements, className, 'component');
          }
        }
      },

      // 2. Check Route definitions and route branch objects
      ObjectExpression(node) {
        // Skip if this object is the metadata argument of a @Component / @Directive (handled in ClassDeclaration)
        if (
          node.parent &&
          node.parent.type === TSESTree.AST_NODE_TYPES.CallExpression &&
          node.parent.callee.type === TSESTree.AST_NODE_TYPES.Identifier &&
          (node.parent.callee.name === 'Component' || node.parent.callee.name === 'Directive')
        ) {
          return;
        }

        // Skip root bootstrapApplication / createApplication objects
        if (
          node.parent &&
          node.parent.type === TSESTree.AST_NODE_TYPES.CallExpression &&
          node.parent.callee.type === TSESTree.AST_NODE_TYPES.Identifier &&
          (node.parent.callee.name === 'bootstrapApplication' || node.parent.callee.name === 'createApplication')
        ) {
          return;
        }

        // Check if this object is a Route definition (has path, loadComponent, children, etc.)
        let isRoute = false;
        let routePath = '';

        for (const prop of node.properties) {
          if (
            prop.type === TSESTree.AST_NODE_TYPES.Property &&
            prop.key.type === TSESTree.AST_NODE_TYPES.Identifier
          ) {
            if (prop.key.name === 'path') {
              isRoute = true;
              if (prop.value.type === TSESTree.AST_NODE_TYPES.Literal && typeof prop.value.value === 'string') {
                routePath = prop.value.value;
              }
            } else if (
              prop.key.name === 'loadComponent' ||
              prop.key.name === 'loadChildren' ||
              prop.key.name === 'children' ||
              prop.key.name === 'canActivate' ||
              prop.key.name === 'matcher'
            ) {
              isRoute = true;
            }
          }
        }

        if (isRoute) {
          const providersProp = node.properties.find(
            (p): p is TSESTree.Property =>
              p.type === TSESTree.AST_NODE_TYPES.Property &&
              p.key.type === TSESTree.AST_NODE_TYPES.Identifier &&
              p.key.name === 'providers' &&
              p.value.type === TSESTree.AST_NODE_TYPES.ArrayExpression
          );

          if (providersProp && providersProp.value.type === TSESTree.AST_NODE_TYPES.ArrayExpression) {
            const elements = providersProp.value.elements.filter(
              (el): el is TSESTree.Expression => el !== null && el.type !== TSESTree.AST_NODE_TYPES.SpreadElement
            );
            const targetName = routePath ? `Route('${routePath}')` : 'Route';
            checkProviderElements(elements, targetName, 'route');
          }
        }
      },
    };
  },
});
