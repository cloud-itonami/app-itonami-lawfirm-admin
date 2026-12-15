import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployWorkerVersion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deploymentAssetsDir: {
      displayName: 'DeploymentAssetsDir';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deploymentDeployedAt: {
      displayName: 'DeploymentDeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deploymentEntry: {
      displayName: 'DeploymentEntry';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deploymentHealthy: {
      displayName: 'DeploymentHealthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    deploymentName: {
      displayName: 'DeploymentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deploymentVersion: {
      displayName: 'DeploymentVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Records a new deployment of the Cloudflare Worker edge BFF with updated entry point and assets.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentAssetsDir: ActionParam.PrimitiveType<'string'>;

    readonly deploymentDeployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deploymentEntry: ActionParam.PrimitiveType<'string'>;

    readonly deploymentHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly deploymentName: ActionParam.PrimitiveType<'string'>;

    readonly deploymentVersion?: ActionParam.PrimitiveType<'string'> | null;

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
     * Records a new deployment of the Cloudflare Worker edge BFF with updated entry point and assets.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployWorkerVersion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployWorkerVersion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new deployment of the Cloudflare Worker edge BFF with updated entry point and assets.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deploymentAssetsDir
 * @param {ActionParam.PrimitiveType<"timestamp">} [deploymentDeployedAt]
 * @param {ActionParam.PrimitiveType<"string">} deploymentEntry
 * @param {ActionParam.PrimitiveType<"boolean">} [deploymentHealthy]
 * @param {ActionParam.PrimitiveType<"string">} deploymentName
 * @param {ActionParam.PrimitiveType<"string">} [deploymentVersion]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployWorkerVersion extends ActionDefinition<deployWorkerVersion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployWorkerVersion';
    description: 'Records a new deployment of the Cloudflare Worker edge BFF with updated entry point and assets.';
    displayName: 'Deploy Worker Version';
    modifiedEntities: {
      WorkerDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: deployWorkerVersion.ParamsDefinition;
    rid: 'ri.action.deploy-worker-version';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-worker-version';

    signatures: deployWorkerVersion.Signatures;
  };
  apiName: 'deployWorkerVersion';
  type: 'action';
  unsanitizedApiName: 'deploy-worker-version';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployWorkerVersion: deployWorkerVersion = {
  apiName: 'deployWorkerVersion',
  type: 'action',
  unsanitizedApiName: 'deploy-worker-version',
  osdkMetadata: $osdkMetadata,
};
