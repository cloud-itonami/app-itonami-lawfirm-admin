import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPartyProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    partyContactEmail: {
      displayName: 'PartyContactEmail';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    partyName: {
      displayName: 'PartyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partyRegisteredAt: {
      displayName: 'PartyRegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    partyRole: {
      displayName: 'PartyRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partyType: {
      displayName: 'PartyType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partyVerified: {
      displayName: 'PartyVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Registers a new party (individual or organization) into the firm's party registry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly partyContactEmail?: ActionParam.PrimitiveType<'string'> | null;

    readonly partyName: ActionParam.PrimitiveType<'string'>;

    readonly partyRegisteredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly partyRole: ActionParam.PrimitiveType<'string'>;

    readonly partyType: ActionParam.PrimitiveType<'string'>;

    readonly partyVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new party (individual or organization) into the firm's party registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPartyProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPartyProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new party (individual or organization) into the firm's party registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [partyContactEmail]
 * @param {ActionParam.PrimitiveType<"string">} partyName
 * @param {ActionParam.PrimitiveType<"timestamp">} [partyRegisteredAt]
 * @param {ActionParam.PrimitiveType<"string">} partyRole
 * @param {ActionParam.PrimitiveType<"string">} partyType
 * @param {ActionParam.PrimitiveType<"boolean">} [partyVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPartyProfile extends ActionDefinition<registerPartyProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPartyProfile';
    description: "Registers a new party (individual or organization) into the firm's party registry.";
    displayName: 'Register Party Profile';
    modifiedEntities: {
      PartyProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPartyProfile.ParamsDefinition;
    rid: 'ri.action.register-party-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-party-profile';

    signatures: registerPartyProfile.Signatures;
  };
  apiName: 'registerPartyProfile';
  type: 'action';
  unsanitizedApiName: 'register-party-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPartyProfile: registerPartyProfile = {
  apiName: 'registerPartyProfile',
  type: 'action',
  unsanitizedApiName: 'register-party-profile',
  osdkMetadata: $osdkMetadata,
};
