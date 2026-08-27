import type { DiInstanceRecord, InjectorTreeNode } from '../models/scope.model.js';
export declare function getTokenName(token: any): string;
export declare class InstanceRegistry {
    private readonly instancesByToken;
    private readonly instancesByObject;
    private readonly recordsById;
    private readonly injectorsById;
    /**
     * Registers a newly discovered or instantiated instance.
     */
    registerInstance(record: Omit<DiInstanceRecord, 'id'> & {
        id?: string;
    }): DiInstanceRecord;
    /**
     * Record a resolution event where a consumer asked for a token.
     */
    recordConsumer(instance: any, consumerName: string): void;
    getRecordByInstance(instance: object): DiInstanceRecord | undefined;
    getRecordsForToken(tokenName: string): DiInstanceRecord[];
    getAllTokens(): string[];
    getAllRecords(): DiInstanceRecord[];
    registerInjector(node: InjectorTreeNode): void;
    getInjector(id: string): InjectorTreeNode | undefined;
    getAllInjectors(): InjectorTreeNode[];
    clear(): void;
}
//# sourceMappingURL=instance-registry.d.ts.map