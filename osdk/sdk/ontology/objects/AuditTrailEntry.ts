import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MatterRecord } from './MatterRecord.js';
import type { PartyProfile } from './PartyProfile.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AuditTrailEntry {
  export type PropertyKeys =
    | 'auditActionType'
    | 'auditActorId'
    | 'auditImmutable'
    | 'auditPayloadHash'
    | 'auditTargetEntityId'
    | 'auditTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly matterRecords: $SingleLinkAccessor<MatterRecord>;
    readonly partyProfiles: PartyProfile.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditActionType'
     */
    readonly auditActionType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditActorId'
     */
    readonly auditActorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditImmutable'
     */
    readonly auditImmutable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditPayloadHash'
     */
    readonly auditPayloadHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditTargetEntityId'
     */
    readonly auditTargetEntityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditTimestamp'
     */
    readonly auditTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AuditTrailEntry, AuditTrailEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuditTrailEntry.Props = keyof AuditTrailEntry.Props,
  > = $Osdk.Instance<AuditTrailEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuditTrailEntry.Props = keyof AuditTrailEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AuditTrailEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AuditTrailEntry';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AuditTrailEntry.ObjectSet;
    props: AuditTrailEntry.Props;
    linksType: AuditTrailEntry.Links;
    strictProps: AuditTrailEntry.StrictProps;
    requiredProps: 'entityId';
    apiName: 'AuditTrailEntry';
    description: 'An immutable log entry recording a state-changing operation or access event within the law firm administration system.';
    displayName: 'Audit Trail Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      matterRecords: $ObjectMetadata.Link<MatterRecord, false>;
      partyProfiles: $ObjectMetadata.Link<PartyProfile, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditActionType'
       */
      auditActionType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditActorId'
       */
      auditActorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditImmutable'
       */
      auditImmutable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditPayloadHash'
       */
      auditPayloadHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditTargetEntityId'
       */
      auditTargetEntityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditTimestamp'
       */
      auditTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AuditTrailEntry';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AuditTrailEntry = {
  type: 'object',
  apiName: 'AuditTrailEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AuditTrailEntry',
  },
} satisfies AuditTrailEntry & { internalDoNotUseMetadata: { rid: string } } as AuditTrailEntry;
