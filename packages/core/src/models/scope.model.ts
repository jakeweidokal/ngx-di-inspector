import type { ProviderToken } from '@angular/core';

export type DiScopePolicy =
  | 'root-singleton'       // Must only exist once in the Root EnvironmentInjector
  | 'platform-singleton'   // Must only exist once across platform
  | 'route-scoped'         // New instance per routed feature, single within route branch
  | 'component-scoped'     // Tied to component/directive lifecycle
  | 'transient'            // Factory / new instance created on every injection request
  | 'multi-provider';      // Aggregates multiple contributors via multi: true

export interface IntentionalShadowMetadata {
  intentional: true;
  reason: string;
  scope?: 'component' | 'route';
  timestamp: number;
}

export interface ScopedTokenOptions<T> {
  policy: DiScopePolicy;
  reason?: string;
  allowShadowing?: boolean;
  factory?: () => T;
}

export interface ScopeRule {
  token?: ProviderToken<any> | string;
  tokenPattern?: RegExp;
  expect: DiScopePolicy;
  allowedProviders?: string[];
  reason?: string;
}

export interface DiInspectorHudOptions {
  /** Whether the HUD overlay is enabled. Default: true */
  enabled?: boolean;
  /** Whether to dynamically auto-attach the HUD overlay to document.body in development mode. Default: true */
  autoAttach?: boolean;
  /** Whether the floating trigger pill at bottom-right is visible by default. Default: true */
  floatingPill?: boolean;
  /** Keyboard shortcut to toggle HUD. Default: 'ctrl+shift+d' */
  hotkey?: string;
  /** LocalStorage key for persisting developer preferences. Default: 'ngx-di-inspector' */
  storageKey?: string;
}

export interface DiInspectorConfig {
  enabled?: boolean;
  rules?: ScopeRule[];
  logToConsole?: boolean;
  hotkey?: string; // Default: 'ctrl+shift+d'
  /** HUD overlay configuration or false to disable UI overlay */
  hud?: boolean | DiInspectorHudOptions;
  /** Shortcut to show/hide the floating trigger pill at bottom-right. Default: true */
  floatingPill?: boolean;
}

export interface DiInstanceRecord {
  id: string;
  tokenName: string;
  tokenRef: any;
  instance: any;
  injectorId: string;
  injectorType: 'root-environment' | 'route-environment' | 'element-node' | 'platform' | 'unknown';
  injectorName: string;
  injectorRef?: any;
  hostElementTag?: string;
  hostElementId?: string;
  hostComponent?: string;
  instantiationTimestamp: number;
  instantiationStackTrace: string;
  filePath?: string;
  isIntentionalShadow: boolean;
  shadowReason?: string;
  scopePolicy: DiScopePolicy;
  consumers: Set<string>;
}

export interface SignalStateProperty {
  propertyName: string;
  isSignal: boolean;
  value: any;
}

export interface InjectorTreeNode {
  id: string;
  name: string;
  type: 'platform' | 'root-environment' | 'route-environment' | 'element-node' | 'unknown';
  parentInjectorId?: string;
  children: InjectorTreeNode[];
  providedTokens: string[];
  elementRef?: HTMLElement;
}
