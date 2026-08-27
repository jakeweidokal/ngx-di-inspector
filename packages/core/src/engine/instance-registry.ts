import { INSPECTOR_INSTANCE_ID } from '../helpers/symbols.js';
import type { DiInstanceRecord, InjectorTreeNode } from '../models/scope.model.js';

let instanceCounter = 0;

export function getTokenName(token: any): string {
  if (!token) return 'UnknownToken';
  if (typeof token === 'string') return token;
  if (typeof token === 'function') return token.name || 'AnonymousService';
  if (typeof token === 'symbol') return token.description || token.toString();
  if (typeof token === 'object') {
    if ('_desc' in token && typeof token._desc === 'string') return token._desc; // InjectionToken
    if ('description' in token && typeof token.description === 'string') return token.description;
    if (token.constructor && token.constructor.name !== 'Object') return token.constructor.name;
    return token.toString();
  }
  return String(token);
}

export class InstanceRegistry {
  private readonly instancesByToken = new Map<string, Set<DiInstanceRecord>>();
  private readonly instancesByObject = new WeakMap<object, DiInstanceRecord>();
  private readonly recordsById = new Map<string, DiInstanceRecord>();
  private readonly injectorsById = new Map<string, InjectorTreeNode>();

  /**
   * Registers a newly discovered or instantiated instance.
   */
  registerInstance(record: Omit<DiInstanceRecord, 'id'> & { id?: string }): DiInstanceRecord {
    const existing = record.instance && typeof record.instance === 'object'
      ? this.instancesByObject.get(record.instance)
      : null;

    if (existing) {
      // Merge consumers
      for (const consumer of record.consumers) {
        existing.consumers.add(consumer);
      }
      return existing;
    }

    const id = record.id || `inst-${++instanceCounter}-${record.tokenName}`;
    const fullRecord: DiInstanceRecord = {
      ...record,
      id,
      consumers: new Set(record.consumers),
    };

    this.recordsById.set(id, fullRecord);

    if (!this.instancesByToken.has(record.tokenName)) {
      this.instancesByToken.set(record.tokenName, new Set());
    }
    this.instancesByToken.get(record.tokenName)!.add(fullRecord);

    if (record.instance && typeof record.instance === 'object') {
      try {
        Object.defineProperty(record.instance, INSPECTOR_INSTANCE_ID, {
          value: id,
          enumerable: false,
          configurable: true,
        });
      } catch {
        // In case object is frozen
      }
      this.instancesByObject.set(record.instance, fullRecord);
    }

    return fullRecord;
  }

  /**
   * Record a resolution event where a consumer asked for a token.
   */
  recordConsumer(instance: any, consumerName: string): void {
    if (!instance || typeof instance !== 'object' || !consumerName) return;
    const record = this.instancesByObject.get(instance);
    if (record) {
      record.consumers.add(consumerName);
    }
  }

  getRecordByInstance(instance: object): DiInstanceRecord | undefined {
    return this.instancesByObject.get(instance);
  }

  getRecordsForToken(tokenName: string): DiInstanceRecord[] {
    const set = this.instancesByToken.get(tokenName);
    return set ? Array.from(set) : [];
  }

  getAllTokens(): string[] {
    return Array.from(this.instancesByToken.keys()).sort();
  }

  getAllRecords(): DiInstanceRecord[] {
    return Array.from(this.recordsById.values());
  }

  registerInjector(node: InjectorTreeNode): void {
    this.injectorsById.set(node.id, node);
  }

  getInjector(id: string): InjectorTreeNode | undefined {
    return this.injectorsById.get(id);
  }

  getAllInjectors(): InjectorTreeNode[] {
    return Array.from(this.injectorsById.values());
  }

  /**
   * Unregisters an instance by its ID when its injector is destroyed.
   */
  unregisterInstance(id: string): boolean {
    const record = this.recordsById.get(id);
    if (!record) return false;

    this.recordsById.delete(id);

    const tokenSet = this.instancesByToken.get(record.tokenName);
    if (tokenSet) {
      tokenSet.delete(record);
      if (tokenSet.size === 0) {
        this.instancesByToken.delete(record.tokenName);
      }
    }

    return true;
  }

  /**
   * Unregisters an instance by its object reference.
   */
  unregisterByInstance(instance: object): boolean {
    const record = this.instancesByObject.get(instance);
    if (!record) return false;
    return this.unregisterInstance(record.id);
  }

  clear(): void {
    this.instancesByToken.clear();
    this.recordsById.clear();
    this.injectorsById.clear();
  }
}
