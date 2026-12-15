import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enableDispatchRoute {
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
    routeEnabled: {
      displayName: 'RouteEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    routeHitCount: {
      displayName: 'RouteHitCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    routeLastHitAt: {
      displayName: 'RouteLastHitAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    routeMethod: {
      displayName: 'RouteMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeNamespace: {
      displayName: 'RouteNamespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeTargetUrl: {
      displayName: 'RouteTargetUrl';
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
   * Activates an edge dispatch route to begin forwarding XRPC requests to the upstream target.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly routeEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly routeHitCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly routeLastHitAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly routeMethod: ActionParam.PrimitiveType<'string'>;

    readonly routeNamespace: ActionParam.PrimitiveType<'string'>;

    readonly routeTargetUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates an edge dispatch route to begin forwarding XRPC requests to the upstream target.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enableDispatchRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enableDispatchRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates an edge dispatch route to begin forwarding XRPC requests to the upstream target.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [routeEnabled]
 * @param {ActionParam.PrimitiveType<"integer">} [routeHitCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [routeLastHitAt]
 * @param {ActionParam.PrimitiveType<"string">} routeMethod
 * @param {ActionParam.PrimitiveType<"string">} routeNamespace
 * @param {ActionParam.PrimitiveType<"string">} routeTargetUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enableDispatchRoute extends ActionDefinition<enableDispatchRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enableDispatchRoute';
    description: 'Activates an edge dispatch route to begin forwarding XRPC requests to the upstream target.';
    displayName: 'Enable Dispatch Route';
    modifiedEntities: {
      EdgeDispatchRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: enableDispatchRoute.ParamsDefinition;
    rid: 'ri.action.enable-dispatch-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enable-dispatch-route';

    signatures: enableDispatchRoute.Signatures;
  };
  apiName: 'enableDispatchRoute';
  type: 'action';
  unsanitizedApiName: 'enable-dispatch-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const enableDispatchRoute: enableDispatchRoute = {
  apiName: 'enableDispatchRoute',
  type: 'action',
  unsanitizedApiName: 'enable-dispatch-route',
  osdkMetadata: $osdkMetadata,
};
