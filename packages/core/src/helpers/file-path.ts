/**
 * Extracts a clean file path (e.g. "src/app/routes/profile/profile.component.ts:15")
 * where a token is provided or instantiated from a call stack or component metadata.
 */
export function extractProvidedFilePath(
  stack?: string,
  hostComponent?: string,
  injectorType?: string
): string {
  if (stack) {
    const lines = stack.split('\n');
    for (const rawLine of lines) {
      const line = rawLine.trim().replace(/\\/g, '/');
      if (!line) continue;

      // Skip internal framework / bundler / devtool lines
      if (
        line.startsWith('Error') ||
        line.includes('/packages/core/') ||
        line.includes('/packages/overlay/') ||
        line.includes('di-interceptor.') ||
        line.includes('instance-registry.') ||
        line.includes('@ngx-di-inspector/') ||
        line.includes('@angular/') ||
        line.includes('/fesm2022/') ||
        line.includes('/node_modules/') ||
        line.includes('zone.js') ||
        line.includes('rxjs') ||
        line.includes('/@vite/') ||
        line.includes('/vite/dist/') ||
        line.includes('webpack/bootstrap') ||
        line.includes('chunk-')
      ) {
        continue;
      }

      // Match common path formats containing .ts, .js, .mjs, .tsx, .jsx
      const match =
        line.match(/(?:at\s+(?:[^\s(]+\s+\()?)?(?:https?:\/\/[^\/]+|\w+:)?(?:\/@fs)?([^\s?):]+(?:\.ts|\.js|\.mjs|\.tsx|\.jsx))(?:\?[^\s:)]*)?(?::(\d+)(?::\d+)?)?/i) ||
        line.match(/([a-zA-Z0-9_\-\/.]+\.(?:ts|js|mjs|tsx|jsx))(?:\?[^\s:)]*)?(?::(\d+)(?::\d+)?)?/);

      if (match) {
        let filePath = match[1];
        const lineNum = match[2];

        // Extract relative path from src/ or app/ if part of a full disk path or URL
        const srcIdx = filePath.indexOf('/src/');
        if (srcIdx !== -1) {
          filePath = filePath.slice(srcIdx + 1);
        } else {
          const appIdx = filePath.indexOf('/app/');
          if (appIdx !== -1) {
            filePath = filePath.slice(appIdx + 1);
          } else if (filePath.startsWith('/') || filePath.includes(':/')) {
            const lastSlash = filePath.lastIndexOf('/');
            if (lastSlash !== -1) {
              filePath = filePath.slice(lastSlash + 1);
            }
          }
        }

        return lineNum ? `${filePath}:${lineNum}` : filePath;
      }
    }
  }

  // Fallbacks based on component or injector scope
  if (hostComponent) {
    const kebab = hostComponent
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .toLowerCase();
    const fileName = kebab.endsWith('-component')
      ? `${kebab.slice(0, -10)}.component.ts`
      : kebab.endsWith('component')
      ? `${kebab.slice(0, -9)}.component.ts`
      : `${kebab}.ts`;
    return fileName;
  }

  if (injectorType === 'root-environment') {
    return 'app.config.ts (root)';
  }

  if (injectorType === 'route-environment') {
    return 'app.routes.ts (route scope)';
  }

  return 'app.config.ts';
}
