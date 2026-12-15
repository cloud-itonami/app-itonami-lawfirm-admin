export const REPO_FULL_NAME = "cloud-itonami/app-itonami-lawfirm-admin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-lawfirm-admin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.lawfirmadminedge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLawfirmAdmin" as const;
export const ONTOLOGY_DISPLAY_NAME = "Law Firm Administration Edge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the law-firm administration edge BFF that routes case and matter requests through Cloudflare Workers to upstream legal processing systems." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/lawfirm-admin-edge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MatterRecord": "entityId",
  "PartyProfile": "entityId",
  "EdgeDispatchRoute": "entityId",
  "WorkerDeployment": "entityId",
  "AuditTrailEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-matter-record": {
    "objectType": "MatterRecord",
    "primaryKey": "entityId"
  },
  "close-matter-record": {
    "objectType": "MatterRecord",
    "primaryKey": "entityId"
  },
  "register-party-profile": {
    "objectType": "PartyProfile",
    "primaryKey": "entityId"
  },
  "enable-dispatch-route": {
    "objectType": "EdgeDispatchRoute",
    "primaryKey": "entityId"
  },
  "deploy-worker-version": {
    "objectType": "WorkerDeployment",
    "primaryKey": "entityId"
  },
  "append-audit-trail-entry": {
    "objectType": "AuditTrailEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
