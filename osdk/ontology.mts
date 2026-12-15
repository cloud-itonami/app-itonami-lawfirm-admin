import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-lawfirm-admin under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMatterRecord = defineObject({
  apiName: "MatterRecord",
  displayName: "Matter Record",
  pluralDisplayName: "Matter Records",
  description: "A legal matter or case managed by the firm, representing the core business entity tracked through the edge BFF.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterTitle: str(),
    matterCategory: str(),
    matterStatus: str(),
    matterPriority: int(),
    matterOpenedAt: ts(),
    matterClosedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartyProfile = defineObject({
  apiName: "PartyProfile",
  displayName: "Party Profile",
  pluralDisplayName: "Party Profiles",
  description: "An entity (individual or organization) associated with a legal matter, such as a party, witness, or stakeholder.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partyName: str(),
    partyType: str(),
    partyRole: str(),
    partyContactEmail: str(),
    partyRegisteredAt: ts(),
    partyVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeDispatchRoute = defineObject({
  apiName: "EdgeDispatchRoute",
  displayName: "Edge Dispatch Route",
  pluralDisplayName: "Edge Dispatch Routes",
  description: "A routing configuration that maps XRPC namespace identifiers to upstream dispatch targets within the Cloudflare Worker edge.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeNamespace: str(),
    routeTargetUrl: str(),
    routeMethod: str(),
    routeEnabled: bool(),
    routeHitCount: int(),
    routeLastHitAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A Cloudflare Worker deployment artifact that serves as the edge BFF, bundling static assets and fetch handlers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentName: str(),
    deploymentEntry: str(),
    deploymentAssetsDir: str(),
    deploymentVersion: str(),
    deploymentDeployedAt: ts(),
    deploymentHealthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "An immutable log entry recording a state-changing operation or access event within the law firm administration system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditActorId: str(),
    auditActionType: str(),
    auditTargetEntityId: str(),
    auditTimestamp: ts(),
    auditPayloadHash: str(),
    auditImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMatterHasParty = defineLink({
  apiName: "matterHasParty",
  one: {
    object: objMatterRecord,
    metadata: {
      apiName: "partyProfiles",
      displayName: "partyProfiles",
      pluralDisplayName: "partyProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartyProfile,
    metadata: {
      apiName: "matterRecords",
      displayName: "matterRecords",
      pluralDisplayName: "matterRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatterHasAuditEntry = defineLink({
  apiName: "matterHasAuditEntry",
  one: {
    object: objMatterRecord,
    metadata: {
      apiName: "auditTrailEntries",
      displayName: "auditTrailEntries",
      pluralDisplayName: "auditTrailEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "matterRecords",
      displayName: "matterRecords",
      pluralDisplayName: "matterRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerServesRoute = defineLink({
  apiName: "workerServesRoute",
  one: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "dispatchRoutes",
      displayName: "dispatchRoutes",
      pluralDisplayName: "dispatchRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeDispatchRoute,
    metadata: {
      apiName: "workerDeployments",
      displayName: "workerDeployments",
      pluralDisplayName: "workerDeployments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteProcessesMatter = defineLink({
  apiName: "routeProcessesMatter",
  one: {
    object: objEdgeDispatchRoute,
    metadata: {
      apiName: "matterRecords",
      displayName: "matterRecords",
      pluralDisplayName: "matterRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatterRecord,
    metadata: {
      apiName: "dispatchRoutes",
      displayName: "dispatchRoutes",
      pluralDisplayName: "dispatchRoutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryReferencesParty = defineLink({
  apiName: "auditEntryReferencesParty",
  one: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "partyProfiles",
      displayName: "partyProfiles",
      pluralDisplayName: "partyProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartyProfile,
    metadata: {
      apiName: "auditTrailEntries",
      displayName: "auditTrailEntries",
      pluralDisplayName: "auditTrailEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenMatterRecord = defineCreateObjectAction({
  objectType: objMatterRecord,
  apiName: "open-matter-record",
  displayName: "Open Matter Record",
  description: "Creates a new matter record with initial status and assigns a priority level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterCategory: reqStr(),
    matterStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseMatterRecord = defineCreateObjectAction({
  objectType: objMatterRecord,
  apiName: "close-matter-record",
  displayName: "Close Matter Record",
  description: "Transitions a matter record to closed status and records the closure timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterCategory: reqStr(),
    matterStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPartyProfile = defineCreateObjectAction({
  objectType: objPartyProfile,
  apiName: "register-party-profile",
  displayName: "Register Party Profile",
  description: "Registers a new party (individual or organization) into the firm's party registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partyName: reqStr(),
    partyType: reqStr(),
    partyRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableDispatchRoute = defineCreateObjectAction({
  objectType: objEdgeDispatchRoute,
  apiName: "enable-dispatch-route",
  displayName: "Enable Dispatch Route",
  description: "Activates an edge dispatch route to begin forwarding XRPC requests to the upstream target.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeNamespace: reqStr(),
    routeTargetUrl: reqStr(),
    routeMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWorkerVersion = defineCreateObjectAction({
  objectType: objWorkerDeployment,
  apiName: "deploy-worker-version",
  displayName: "Deploy Worker Version",
  description: "Records a new deployment of the Cloudflare Worker edge BFF with updated entry point and assets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentName: reqStr(),
    deploymentEntry: reqStr(),
    deploymentAssetsDir: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditTrailEntry = defineCreateObjectAction({
  objectType: objAuditTrailEntry,
  apiName: "append-audit-trail-entry",
  displayName: "Append Audit Trail Entry",
  description: "Appends an immutable audit entry recording a state-changing operation on a domain entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditActorId: reqStr(),
    auditActionType: reqStr(),
    auditTargetEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
