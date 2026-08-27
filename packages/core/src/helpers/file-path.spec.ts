import { describe, expect, it } from 'vitest';
import { extractProvidedFilePath } from './file-path.js';

describe('extractProvidedFilePath', () => {
  it('extracts clean file path and line number from Vite Chrome stack trace', () => {
    const stack = `Error
    at DiInterceptor.handleResolution (http://localhost:5173/@fs/C:/Users/weido/repos/ngx-di-inspector/packages/core/src/engine/di-interceptor.ts:286:19)
    at Injector.get (http://localhost:5173/@fs/C:/Users/weido/repos/ngx-di-inspector/packages/core/src/engine/di-interceptor.ts:178:16)
    at new ProfileComponent (http://localhost:5173/src/app/routes/profile/profile.component.ts?t=1740000000000:15:23)
    at ProfileComponent_Template (http://localhost:5173/src/app/routes/profile/profile.component.ts:32:1)`;

    const path = extractProvidedFilePath(stack, 'ProfileComponent', 'element-node');
    expect(path).toBe('src/app/routes/profile/profile.component.ts:15');
  });

  it('extracts clean file path from Windows full path in stack trace', () => {
    const stack = `Error
    at DiInterceptor.handleResolution (C:\\Users\\weido\\repos\\ngx-di-inspector\\packages\\core\\src\\engine\\di-interceptor.ts:286:19)
    at C:\\Users\\weido\\repos\\ngx-di-inspector\\apps\\demo-app\\src\\app\\services\\cart.store.ts:25:10`;

    const path = extractProvidedFilePath(stack);
    expect(path).toBe('src/app/services/cart.store.ts:25');
  });

  it('extracts clean file path from Firefox stack trace', () => {
    const stack = `handleResolution@http://localhost:5173/@fs/C:/Users/weido/repos/ngx-di-inspector/packages/core/src/engine/di-interceptor.ts:286:19
get@http://localhost:5173/@fs/C:/Users/weido/repos/ngx-di-inspector/packages/core/src/engine/di-interceptor.ts:178:16
ProfileComponent@http://localhost:5173/src/app/routes/profile/profile.component.ts:15:23`;

    const path = extractProvidedFilePath(stack);
    expect(path).toBe('src/app/routes/profile/profile.component.ts:15');
  });

  it('extracts path from Webpack bundle stack trace', () => {
    const stack = `Error
    at DiInterceptor.handleResolution (di-interceptor.ts:286:19)
    at webpack:///src/app/routes/widgets/widgets.component.ts:12:1`;

    const path = extractProvidedFilePath(stack);
    expect(path).toBe('src/app/routes/widgets/widgets.component.ts:12');
  });

  it('falls back to component name when stack is empty or purely internal', () => {
    const stack = `Error
    at DiInterceptor.handleResolution (di-interceptor.ts:286:19)
    at Object.factory (@angular/core/fesm2022/core.mjs:100:1)`;

    const path = extractProvidedFilePath(stack, 'UserProfileComponent', 'element-node');
    expect(path).toBe('user-profile.component.ts');
  });

  it('falls back to root config for root environment when no stack path is available', () => {
    const path = extractProvidedFilePath('', undefined, 'root-environment');
    expect(path).toBe('app.config.ts (root)');
  });

  it('falls back to route config for route environment when no stack path is available', () => {
    const path = extractProvidedFilePath('', undefined, 'route-environment');
    expect(path).toBe('app.routes.ts (route scope)');
  });
});
