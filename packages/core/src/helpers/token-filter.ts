import { getTokenName } from '../engine/instance-registry.js';
import { INTENTIONAL_SHADOW_META, SCOPED_TOKEN_META } from './symbols.js';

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
  'ChainedInjector',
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
  'DomRendererFactory2',
  'AnimationRendererFactory',
  'NoneEncapsulationDomRenderer',
  'EmulatedEncapsulationDomRenderer',
  'ShadowDomRenderer',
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
  'LQueries_',
  'LQueries',
  'LView',
  'TView',
  'TNode',
  'TElementNode',
  'LContainer',
  'TContainerNode',
  'NavigationEnd',
  'NavigationStart',
  'NavigationCancel',
  'NavigationError',
  'RoutesRecognized',
  'GuardsCheckStart',
  'GuardsCheckEnd',
  'ResolveStart',
  'ResolveEnd',
  'RouteConfigLoadStart',
  'RouteConfigLoadEnd',
  'Scroll',
]);

const NON_SERVICE_CONSTRUCTOR_NAMES = new Set([
  // JavaScript standard built-ins
  'Object',
  'Function',
  'Array',
  'Number',
  'Boolean',
  'String',
  'Symbol',
  'BigInt',
  'Date',
  'RegExp',
  'Map',
  'Set',
  'WeakMap',
  'WeakSet',
  'Promise',
  'Error',
  'EvalError',
  'RangeError',
  'ReferenceError',
  'SyntaxError',
  'TypeError',
  'URIError',
  'ArrayBuffer',
  'Uint8Array',
  'Int8Array',
  'Uint16Array',
  'Int16Array',
  'Uint32Array',
  'Int32Array',
  'Float32Array',
  'Float64Array',
  'DataView',
  'Math',
  'JSON',
  'Reflect',
  'Proxy',
  // DOM Nodes & Elements
  'Node',
  'Element',
  'HTMLElement',
  'HTMLAnchorElement',
  'HTMLDivElement',
  'HTMLSpanElement',
  'HTMLInputElement',
  'HTMLButtonElement',
  'HTMLParagraphElement',
  'HTMLHeadingElement',
  'HTMLUListElement',
  'HTMLLIElement',
  'HTMLTableElement',
  'HTMLTableRowElement',
  'HTMLTableCellElement',
  'HTMLImageElement',
  'HTMLPreElement',
  'HTMLBodyElement',
  'HTMLHtmlElement',
  'HTMLHeadElement',
  'SVGElement',
  'SVGLineElement',
  'SVGSVGElement',
  'SVGPathElement',
  'SVGCircleElement',
  'SVGPolylineElement',
  'SVGPolygonElement',
  'Text',
  'Comment',
  'DocumentFragment',
  'EventTarget',
  'Event',
  'CustomEvent',
  'MouseEvent',
  'KeyboardEvent',
  // RxJS primitives
  'Observable',
  'Subject',
  'BehaviorSubject',
  'ReplaySubject',
  'AsyncSubject',
  'Subscription',
  'Subscriber',
  'SafeSubscriber',
  'OperatorSubscriber',
  'AnonymousSubject',
  'ConnectableObservable',
]);

/**
 * Determines whether a token or instance belongs to Angular's internal framework runtime,
 * standard browser DOM structures, or standard JavaScript built-ins.
 */
export function isInternalFrameworkToken(token: any, tokenName: string, instance?: any): boolean {
  if (!tokenName || tokenName === 'UnknownToken') return true;

  if (INTERNAL_ANGULAR_TOKENS.has(tokenName) || NON_SERVICE_CONSTRUCTOR_NAMES.has(tokenName)) {
    return true;
  }

  // DOM node & element checks
  if (typeof Node !== 'undefined' && instance instanceof Node) {
    return true;
  }
  if (tokenName.startsWith('HTML') || tokenName.startsWith('SVG')) {
    return true;
  }
  if (tokenName.endsWith('Element') || tokenName.endsWith('Renderer') || tokenName.endsWith('Renderer2')) {
    return true;
  }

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
    if (
      ctorName &&
      (INTERNAL_ANGULAR_TOKENS.has(ctorName) ||
        NON_SERVICE_CONSTRUCTOR_NAMES.has(ctorName) ||
        ctorName.startsWith('_') ||
        ctorName.startsWith('ɵ') ||
        ctorName.startsWith('Ng') ||
        ctorName.startsWith('R3') ||
        ctorName.startsWith('HTML') ||
        ctorName.startsWith('SVG') ||
        ctorName.endsWith('Element') ||
        ctorName.endsWith('Renderer') ||
        ctorName.endsWith('Renderer2') ||
        ctorName === 'Array' ||
        ctorName === 'Function')
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Validates whether a token and/or instance is a legitimate application service.
 */
export function isValidApplicationService(token: any, instance?: any): boolean {
  if (!token && !instance) return false;
  const tokenName = getTokenName(token || instance?.constructor);
  if (isInternalFrameworkToken(token, tokenName, instance)) return false;

  // DOM node & JS built-in rejection
  if (typeof Node !== 'undefined' && instance instanceof Node) return false;
  if (instance && (typeof instance !== 'object' || Array.isArray(instance))) return false;

  // Has @Injectable() metadata or InjectionToken or provideShadowed or valid class
  if (token?.ɵprov || token?.ɵfac) return true;
  if (instance?.constructor?.ɵprov || instance?.constructor?.ɵfac) return true;
  if (token && typeof token === 'object' && ('_desc' in token || 'description' in token)) return true;
  if (token && (token[SCOPED_TOKEN_META] || token[INTENTIONAL_SHADOW_META])) return true;
  if (instance && (instance[SCOPED_TOKEN_META] || instance[INTENTIONAL_SHADOW_META])) return true;
  if (instance?.constructor && instance.constructor[INTENTIONAL_SHADOW_META]) return true;

  // Class constructor with prototype
  if (typeof token === 'function' && token.prototype) return true;
  if (instance?.constructor && typeof instance.constructor === 'function' && instance.constructor !== Object) {
    return true;
  }

  return false;
}
