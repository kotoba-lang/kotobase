<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# kotoba-lang/kotobase — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.kotoba-lang-kotobase-v1`
- **Display Name**: Kotobase Governed Commit DAG
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaseGovernedDagToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaseGovernedDagToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 114 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CommitDagNode` (PK: `entityId`) — A signed immutable commit in the kotobase DAG, identified by its CID.
- `DatomRecord` (PK: `entityId`) — A single datom (attribute-value assertion) in the Datomic-shaped database layer.
- `CapabilityBackend` (PK: `entityId`) — A pluggable storage backend for capability workloads (Actordb, Ceramic, Holochain, Merkle-BPlus, etc.).
- `GovernedExecutionContract` (PK: `entityId`) — An ADR or oracle document defining a governed execution boundary, causal trust, or port adapter contract.
- `SemanticPlane` (PK: `entityId`) — A semantic chunk or corpus plane used for knowledge graph traversal and CID-based semantic indexing.
- `IdentityScheme` (PK: `entityId`) — A cryptographic identity scheme (Ed25519, etc.) used for signing commits and verifying authority.
