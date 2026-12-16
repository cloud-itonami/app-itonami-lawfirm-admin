<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-lawfirm-admin — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-lawfirm-admin-v1`
- **Display Name**: Law Firm Administration Edge Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `lawfirmAdminEdgeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `lawfirmAdminEdgeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `MatterRecord` (PK: `entityId`) — A legal matter managed through the lawfirm-admin edge, representing a case or engagement tracked by the firm.
- `PartyProfile` (PK: `entityId`) — A registered party (individual or entity) associated with a matter in the law firm system.
- `EdgeDispatchRoute` (PK: `entityId`) — A routing configuration that maps incoming xrpc requests to upstream dispatch targets.
- `WorkerDeployment` (PK: `entityId`) — A deployment record for the Cloudflare Worker instance serving the lawfirm-admin edge.
- `AuditTrailEntry` (PK: `entityId`) — An immutable log entry recording state transitions and governance actions within the edge system.
