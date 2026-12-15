import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendAuditTrailEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditActionType: {
      displayName: 'AuditActionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditActorId: {
      displayName: 'AuditActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditImmutable: {
      displayName: 'AuditImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    auditPayloadHash: {
      displayName: 'AuditPayloadHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    auditTargetEntityId: {
      displayName: 'AuditTargetEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditTimestamp: {
      displayName: 'AuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends an immutable audit entry recording a state-changing operation on a domain entity.
   */
  export interface Params {
    readonly auditActionType: ActionParam.PrimitiveType<'string'>;

    readonly auditActorId: ActionParam.PrimitiveType<'string'>;

    readonly auditImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly auditPayloadHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly auditTargetEntityId: ActionParam.PrimitiveType<'string'>;

    readonly auditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable audit entry recording a state-changing operation on a domain entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendAuditTrailEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendAuditTrailEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable audit entry recording a state-changing operation on a domain entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditActionType
 * @param {ActionParam.PrimitiveType<"string">} auditActorId
 * @param {ActionParam.PrimitiveType<"boolean">} [auditImmutable]
 * @param {ActionParam.PrimitiveType<"string">} [auditPayloadHash]
 * @param {ActionParam.PrimitiveType<"string">} auditTargetEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendAuditTrailEntry extends ActionDefinition<appendAuditTrailEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendAuditTrailEntry';
    description: 'Appends an immutable audit entry recording a state-changing operation on a domain entity.';
    displayName: 'Append Audit Trail Entry';
    modifiedEntities: {
      AuditTrailEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendAuditTrailEntry.ParamsDefinition;
    rid: 'ri.action.append-audit-trail-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-audit-trail-entry';

    signatures: appendAuditTrailEntry.Signatures;
  };
  apiName: 'appendAuditTrailEntry';
  type: 'action';
  unsanitizedApiName: 'append-audit-trail-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendAuditTrailEntry: appendAuditTrailEntry = {
  apiName: 'appendAuditTrailEntry',
  type: 'action',
  unsanitizedApiName: 'append-audit-trail-entry',
  osdkMetadata: $osdkMetadata,
};
