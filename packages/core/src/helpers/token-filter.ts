/**
 * Internal Angular Framework & DevTools Token Filter
 */

const INTERNAL_ANGULAR_TOKENS = new Set([
  'ApplicationRef',
  'ApplicationInitStatus',
  'ApplicationConfig',
  'APP_INITIALIZER',
  'APP_BOOTSTRAP_LISTENER',
  'APP_ID',
  'BrowserModule',
  'BrowserModule Providers Marker',
  'BROWSER_MODULE_PROVIDERS_MARKER',
  'ChangeDetectionScheduler',
  'ChangeDetectorRef',
  'ChangeDetectionStrategy',
  'Compiler',
  'CompilerFactory',
  'COMPILER_OPTIONS',
  'ComponentFactoryResolver',
  'ComponentRef',
  'ElementRef',
  'TemplateRef',
  'ViewContainerRef',
  'ViewRef',
  'EmbeddedViewRef',
  'DOCUMENT',
  'DocumentToken',
  'Document',
  'ENVIRONMENT_INITIALIZER',
  'EnvironmentInitializer',
  'EnvironmentInjector',
  'Injector',
  'INJECTOR',
  'NullInjector',
  'R3Injector',
  'NodeInjector',
  'ElementInjector',
  'ErrorHandler',
  'ERROR_HANDLER',
  'EventManager',
  'EventManagerPlugins',
  'EVENT_MANAGER_PLUGINS',
  'DomEventsPlugin',
  'KeyEventsPlugin',
  'HammerGesturesPlugin',
  'HttpClient',
  'HttpHandler',
  'HttpBackend',
  'XhrFactory',
  'HttpXhrBackend',
  'HTTP_INTERCEPTORS',
  'FETCH_BACKEND',
  'REQUESTS_CONTRIBUTOR',
  'ImageConfig',
  'IMAGE_CONFIG',
  'IMAGE_LOADER',
  'IMAGE_CONFIG_DEFAULTS',
  'IterableDiffers',
  'KeyValueDiffers',
  'LOCALE_ID',
  'LocaleId',
  'LOCATION_INITIALIZED',
  'Location',
  'LocationStrategy',
  'PathLocationStrategy',
  'HashLocationStrategy',
  'PlatformLocation',
  'PLATFORM_ID',
  'PLATFORM_INITIALIZER',
  'NG_REFLECT_FLAG',
  'PRESERVE_HOST_CONTENT',
  'RemoveStylesOnCompDestroy',
  'RendererFactory2',
  'Renderer2',
  'DefaultDomRenderer2',
  'ROUTES',
  'ROUTER_CONFIGURATION',
  'ROUTER_INITIALIZER',
  'ROUTER_PROVIDERS',
  'RouterConfigOptions',
  'NavigationTransitions',
  'Router',
  'ActivatedRoute',
  'NavigationHistory',
  'UrlSerializer',
  'ChildrenOutletContexts',
  'ROUTER_OUTLET_DATA',
  'ROUTE_DATA',
  'RouterOutlet',
  'Sanitizer',
  'DomSanitizer',
  'Testability',
  'TestabilityRegistry',
  'Title',
  'Meta',
  'TransferState',
  'Zone',
  'NgZone',
  'NoopNgZone',
  'ZONE_INITIALIZER',
  'DiInspectorService',
  'DiInspectorHudComponent',
  'INSPECTOR_INSTANCE_ID',
  'bootstrap done indicator',
  'router config',
  'router configuration',
  'app bootstrap',
  'app initializer',
  'router preload',
  'router navigation',
]);

/**
 * Determines whether a token or instance belongs to Angular's internal framework runtime.
 */
export function isInternalFrameworkToken(token: any, tokenName: string, instance?: any): boolean {
  if (!tokenName || tokenName === 'UnknownToken') return true;

  if (INTERNAL_ANGULAR_TOKENS.has(tokenName)) return true;

  // Framework internal naming prefixes (underscore, theta, Ng prefix)
  if (
    tokenName.startsWith('_') ||
    tokenName.startsWith('ɵ') ||
    tokenName.startsWith('Ng')
  ) {
    return true;
  }

  // Internal framework string tokens with spaces (e.g. "bootstrap done indicator", "router config")
  if (
    tokenName.includes(' ') &&
    (tokenName === tokenName.toLowerCase() ||
      tokenName.includes('Marker') ||
      tokenName.includes('internal') ||
      tokenName.includes('config') ||
      tokenName.includes('indicator') ||
      tokenName.includes('bootstrap'))
  ) {
    return true;
  }

  // Symbol or internal tokens
  if (typeof token === 'symbol') {
    const desc = token.description || '';
    if (
      desc.startsWith('_') ||
      desc.startsWith('ng') ||
      desc.startsWith('ɵ') ||
      desc.includes('Angular')
    ) {
      return true;
    }
  }

  // Multi-provider collections (arrays) are not single service instances
  if (Array.isArray(instance)) {
    return true;
  }

  // Check instance constructor
  if (instance && typeof instance === 'object') {
    const ctorName = instance.constructor?.name;
    if (ctorName && (INTERNAL_ANGULAR_TOKENS.has(ctorName) || ctorName.startsWith('_'))) {
      return true;
    }
    if (
      ctorName &&
      (ctorName.startsWith('ɵ') ||
        ctorName.startsWith('Ng') ||
        ctorName.startsWith('R3') ||
        ctorName === 'Array' ||
        ctorName === 'Function')
    ) {
      return true;
    }
  }

  return false;
}
