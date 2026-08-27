import { afterAll, describe, it } from 'vitest';
import { RuleTester } from '@typescript-eslint/rule-tester';
import { noUnintentionalShadowingRule } from './no-unintentional-shadowing.js';

RuleTester.afterAll = afterAll;
RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const ruleTester = new RuleTester();

describe('no-unintentional-shadowing ESLint Rule', () => {
  ruleTester.run('no-unintentional-shadowing', noUnintentionalShadowingRule, {
    valid: [
      {
        code: `
        @Component({
          selector: 'app-widget',
          template: '<p>test</p>'
        })
        export class WidgetComponent {}
        `,
      },
      {
        code: `
        @Component({
          selector: 'app-widget',
          providers: [
            provideShadowed(LoggerService, { reason: 'Feature isolated logger' })
          ]
        })
        export class WidgetComponent {}
        `,
      },
      {
        code: `
        @Component({
          selector: 'app-widget',
          providers: [
            { provide: 'SOME_NON_SERVICE_TOKEN', useValue: 123 }
          ]
        })
        export class WidgetComponent {}
        `,
      },
      // Valid Route provider with provideShadowed
      {
        code: `
        export const routes = [
          {
            path: 'admin',
            providers: [
              provideShadowed(AdminService, { reason: 'Route scoped admin service' })
            ],
            loadComponent: () => import('./admin')
          }
        ];
        `,
      },
    ],
    invalid: [
      // Component accidental shadow
      {
        code: `
        @Component({
          selector: 'app-profile',
          providers: [AuthService]
        })
        export class ProfileComponent {}
        `,
        errors: [
          {
            messageId: 'unintentionalShadow',
            data: {
              token: 'AuthService',
              target: 'ProfileComponent',
            },
            suggestions: [
              {
                messageId: 'suggestProvideShadowed',
                data: { token: 'AuthService' },
                output: `
        @Component({
          selector: 'app-profile',
          providers: [provideShadowed(AuthService, { reason: 'Intentional component-scoped instance' })]
        })
        export class ProfileComponent {}
        `,
              },
            ],
          },
        ],
        output: `
        @Component({
          selector: 'app-profile',
          providers: [provideShadowed(AuthService, { reason: 'Intentional component-scoped instance' })]
        })
        export class ProfileComponent {}
        `,
      },
      // Route accidental shadow
      {
        code: `
        export const routes = [
          {
            path: 'admin',
            providers: [AdminAuthService],
            loadComponent: () => import('./admin')
          }
        ];
        `,
        errors: [
          {
            messageId: 'unintentionalShadow',
            data: {
              token: 'AdminAuthService',
              target: "Route('admin')",
            },
            suggestions: [
              {
                messageId: 'suggestProvideShadowed',
                data: { token: 'AdminAuthService' },
                output: `
        export const routes = [
          {
            path: 'admin',
            providers: [provideShadowed(AdminAuthService, { reason: 'Intentional route-scoped instance' })],
            loadComponent: () => import('./admin')
          }
        ];
        `,
              },
            ],
          },
        ],
        output: `
        export const routes = [
          {
            path: 'admin',
            providers: [provideShadowed(AdminAuthService, { reason: 'Intentional route-scoped instance' })],
            loadComponent: () => import('./admin')
          }
        ];
        `,
      },
    ],
  });
});
