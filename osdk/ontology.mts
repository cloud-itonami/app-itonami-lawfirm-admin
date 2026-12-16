import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMatterRecord = defineObject({
  apiName: "MatterRecord",
  displayName: "Matter Record",
  pluralDisplayName: "Matter Records",
  description: "A legal matter managed through the lawfirm-admin edge, representing a case or engagement tracked by the firm.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterTitle: str(),
    matterStatus: str(),
    matterType: str(),
    openedAt: ts(),
    closedAt: ts(),
    feeEstimate: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartyProfile = defineObject({
  apiName: "PartyProfile",
  displayName: "Party Profile",
  pluralDisplayName: "Party Profiles",
  description: "A registered party (individual or entity) associated with a matter in the law firm system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partyName: str(),
    partyType: str(),
    registeredAt: ts(),
    isActive: bool(),
    contactEmail: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeDispatchRoute = defineObject({
  apiName: "EdgeDispatchRoute",
  displayName: "Edge Dispatch Route",
  pluralDisplayName: "Edge Dispatch Routes",
  description: "A routing configuration that maps incoming xrpc requests to upstream dispatch targets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeNsid: str(),
    upstreamTarget: str(),
    isEnabled: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A deployment record for the Cloudflare Worker instance serving the lawfirm-admin edge.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentVersion: str(),
    deployedAt: ts(),
    isProduction: bool(),
    assetCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "An immutable log entry recording state transitions and governance actions within the edge system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionName: str(),
    actorId: str(),
    occurredAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "matterRecord",
      displayName: "matterRecord",
      pluralDisplayName: "matterRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchRouteServesMatter = defineLink({
  apiName: "dispatchRouteServesMatter",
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
      apiName: "dispatchRoute",
      displayName: "dispatchRoute",
      pluralDisplayName: "dispatchRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerDeploymentRoutesTo = defineLink({
  apiName: "workerDeploymentRoutesTo",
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
      apiName: "workerDeployment",
      displayName: "workerDeployment",
      pluralDisplayName: "workerDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryCoversDeployment = defineLink({
  apiName: "auditEntryCoversDeployment",
  one: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "workerDeployments",
      displayName: "workerDeployments",
      pluralDisplayName: "workerDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "auditTrailEntry",
      displayName: "auditTrailEntry",
      pluralDisplayName: "auditTrailEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "lawfirmAdminEdgeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "lawfirmAdminEdgeGovernedRecords",
      displayName: "lawfirmAdminEdgeGovernedRecords",
      pluralDisplayName: "lawfirmAdminEdgeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatterRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "lawfirmAdminEdgeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "lawfirmAdminEdgeDomainItems",
      displayName: "lawfirmAdminEdgeDomainItems",
      pluralDisplayName: "lawfirmAdminEdgeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatterRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionOpenMatterRecord = defineCreateObjectAction({
  objectType: objMatterRecord,
  apiName: "open-matter-record",
  displayName: "Open Matter Record",
  description: "Opens a new matter record and sets its status to active with an openedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterStatus: reqStr(),
    matterType: reqStr(),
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
  description: "Closes an active matter record, setting closedAt and transitioning status to closed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterStatus: reqStr(),
    matterType: reqStr(),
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
  description: "Registers a new party profile and links it to an existing matter record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partyName: reqStr(),
    partyType: reqStr(),
    registeredAt: reqTs(),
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
  description: "Enables a dispatch route, verifying egress posture before activation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeNsid: reqStr(),
    upstreamTarget: reqStr(),
    isEnabled: reqBool(),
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
  description: "Records a new worker deployment with validation digest and routes it to active dispatch routes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentVersion: reqStr(),
    deployedAt: reqTs(),
    isProduction: reqBool(),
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
  description: "Appends an immutable audit entry capturing the current governance action and execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionName: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
