import { INSPECTOR_INSTANCE_ID } from '../helpers/symbols.js';
let instanceCounter = 0;
export function getTokenName(token) {
    if (!token)
        return 'UnknownToken';
    if (typeof token === 'string')
        return token;
    if (typeof token === 'function')
        return token.name || 'AnonymousService';
    if (typeof token === 'symbol')
        return token.description || token.toString();
    if (typeof token === 'object') {
        if ('_desc' in token && typeof token._desc === 'string')
            return token._desc; // InjectionToken
        if ('description' in token && typeof token.description === 'string')
            return token.description;
        if (token.constructor && token.constructor.name !== 'Object')
            return token.constructor.name;
        return token.toString();
    }
    return String(token);
}
export class InstanceRegistry {
    constructor() {
        this.instancesByToken = new Map();
        this.instancesByObject = new WeakMap();
        this.recordsById = new Map();
        this.injectorsById = new Map();
    }
    /**
     * Registers a newly discovered or instantiated instance.
     */
    registerInstance(record) {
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
        const fullRecord = {
            ...record,
            id,
            consumers: new Set(record.consumers),
        };
        this.recordsById.set(id, fullRecord);
        if (!this.instancesByToken.has(record.tokenName)) {
            this.instancesByToken.set(record.tokenName, new Set());
        }
        this.instancesByToken.get(record.tokenName).add(fullRecord);
        if (record.instance && typeof record.instance === 'object') {
            try {
                Object.defineProperty(record.instance, INSPECTOR_INSTANCE_ID, {
                    value: id,
                    enumerable: false,
                    configurable: true,
                });
            }
            catch {
                // In case object is frozen
            }
            this.instancesByObject.set(record.instance, fullRecord);
        }
        return fullRecord;
    }
    /**
     * Record a resolution event where a consumer asked for a token.
     */
    recordConsumer(instance, consumerName) {
        if (!instance || typeof instance !== 'object' || !consumerName)
            return;
        const record = this.instancesByObject.get(instance);
        if (record) {
            record.consumers.add(consumerName);
        }
    }
    getRecordByInstance(instance) {
        return this.instancesByObject.get(instance);
    }
    getRecordsForToken(tokenName) {
        const set = this.instancesByToken.get(tokenName);
        return set ? Array.from(set) : [];
    }
    getAllTokens() {
        return Array.from(this.instancesByToken.keys()).sort();
    }
    getAllRecords() {
        return Array.from(this.recordsById.values());
    }
    registerInjector(node) {
        this.injectorsById.set(node.id, node);
    }
    getInjector(id) {
        return this.injectorsById.get(id);
    }
    getAllInjectors() {
        return Array.from(this.injectorsById.values());
    }
    clear() {
        this.instancesByToken.clear();
        this.recordsById.clear();
        this.injectorsById.clear();
    }
}
//# sourceMappingURL=instance-registry.js.map