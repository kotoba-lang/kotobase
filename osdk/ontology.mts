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

export const objCommitDagNode = defineObject({
  apiName: "CommitDagNode",
  displayName: "Commit DAG Node",
  pluralDisplayName: "Commit DAG Nodes",
  description: "A signed immutable commit in the kotobase DAG, identified by its CID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    parentCids: str(),
    signedAt: ts(),
    isSigned: bool(),
    schemaVersion: int(),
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

export const objDatomRecord = defineObject({
  apiName: "DatomRecord",
  displayName: "Datom Record",
  pluralDisplayName: "Datom Records",
  description: "A single datom (attribute-value assertion) in the Datomic-shaped database layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attribute: str(),
    value: str(),
    txIndex: int(),
    committedAt: ts(),
    retracted: bool(),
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

export const objCapabilityBackend = defineObject({
  apiName: "CapabilityBackend",
  displayName: "Capability Backend",
  pluralDisplayName: "Capability Backends",
  description: "A pluggable storage backend for capability workloads (Actordb, Ceramic, Holochain, Merkle-BPlus, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    backendName: str(),
    isRemote: bool(),
    encryptionEnabled: bool(),
    registeredAt: ts(),
    benchScore: dbl(),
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

export const objGovernedExecutionContract = defineObject({
  apiName: "GovernedExecutionContract",
  displayName: "Governed Execution Contract",
  pluralDisplayName: "Governed Execution Contracts",
  description: "An ADR or oracle document defining a governed execution boundary, causal trust, or port adapter contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractId: str(),
    category: str(),
    isEnforced: bool(),
    issuedAt: ts(),
    replayable: bool(),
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

export const objSemanticPlane = defineObject({
  apiName: "SemanticPlane",
  displayName: "Semantic Plane",
  pluralDisplayName: "Semantic Planes",
  description: "A semantic chunk or corpus plane used for knowledge graph traversal and CID-based semantic indexing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planeName: str(),
    chunkCount: int(),
    coverageRatio: dbl(),
    lastIndexedAt: ts(),
    isActive: bool(),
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

export const objIdentityScheme = defineObject({
  apiName: "IdentityScheme",
  displayName: "Identity Scheme",
  pluralDisplayName: "Identity Schemes",
  description: "A cryptographic identity scheme (Ed25519, etc.) used for signing commits and verifying authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    schemeName: str(),
    keyLengthBits: int(),
    isHostScoped: bool(),
    activatedAt: ts(),
    supportsReboot: bool(),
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

export const linkCommitContainsDatoms = defineLink({
  apiName: "commitContainsDatoms",
  one: {
    object: objCommitDagNode,
    metadata: {
      apiName: "commitNode",
      displayName: "commitNode",
      pluralDisplayName: "commitNode",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomRecord,
    metadata: {
      apiName: "datomRecords",
      displayName: "datomRecords",
      pluralDisplayName: "datomRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBackendStoresCommits = defineLink({
  apiName: "backendStoresCommits",
  one: {
    object: objCapabilityBackend,
    metadata: {
      apiName: "backend",
      displayName: "backend",
      pluralDisplayName: "backend",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitDagNode,
    metadata: {
      apiName: "storedCommits",
      displayName: "storedCommits",
      pluralDisplayName: "storedCommits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractGovernsBackend = defineLink({
  apiName: "contractGovernsBackend",
  one: {
    object: objGovernedExecutionContract,
    metadata: {
      apiName: "governingContract",
      displayName: "governingContract",
      pluralDisplayName: "governingContract",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapabilityBackend,
    metadata: {
      apiName: "governedBackends",
      displayName: "governedBackends",
      pluralDisplayName: "governedBackends",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSemanticPlaneIndexesCommits = defineLink({
  apiName: "semanticPlaneIndexesCommits",
  one: {
    object: objSemanticPlane,
    metadata: {
      apiName: "semanticPlane",
      displayName: "semanticPlane",
      pluralDisplayName: "semanticPlane",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitDagNode,
    metadata: {
      apiName: "indexedCommits",
      displayName: "indexedCommits",
      pluralDisplayName: "indexedCommits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentitySchemeSignsCommits = defineLink({
  apiName: "identitySchemeSignsCommits",
  one: {
    object: objIdentityScheme,
    metadata: {
      apiName: "identityScheme",
      displayName: "identityScheme",
      pluralDisplayName: "identityScheme",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitDagNode,
    metadata: {
      apiName: "signedCommits",
      displayName: "signedCommits",
      pluralDisplayName: "signedCommits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaseGovernedDagToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaseGovernedDagGovernedRecords",
      displayName: "kotobaseGovernedDagGovernedRecords",
      pluralDisplayName: "kotobaseGovernedDagGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitDagNode,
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
  apiName: "kotobaseGovernedDagToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaseGovernedDagDomainItems",
      displayName: "kotobaseGovernedDagDomainItems",
      pluralDisplayName: "kotobaseGovernedDagDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitDagNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionVerifyCommitSignature = defineCreateObjectAction({
  objectType: objCommitDagNode,
  apiName: "verify-commit-signature",
  displayName: "Verify Commit Signature",
  description: "Verify the cryptographic signature on a commit DAG node and update isSigned status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cid: reqStr(),
    parentCids: reqStr(),
    signedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetractDatom = defineCreateObjectAction({
  objectType: objDatomRecord,
  apiName: "retract-datom",
  displayName: "Retract Datom",
  description: "Mark a datom as retracted within the Datomic-shaped database layer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attribute: reqStr(),
    value: reqStr(),
    txIndex: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCapabilityBackend = defineCreateObjectAction({
  objectType: objCapabilityBackend,
  apiName: "register-capability-backend",
  displayName: "Register Capability Backend",
  description: "Register a new storage backend for capability workload execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    backendName: reqStr(),
    isRemote: reqBool(),
    encryptionEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernedContract = defineCreateObjectAction({
  objectType: objGovernedExecutionContract,
  apiName: "enforce-governed-contract",
  displayName: "Enforce Governed Contract",
  description: "Toggle enforcement status of a governed execution contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractId: reqStr(),
    category: reqStr(),
    isEnforced: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIndexSemanticPlane = defineCreateObjectAction({
  objectType: objSemanticPlane,
  apiName: "index-semantic-plane",
  displayName: "Index Semantic Plane",
  description: "Trigger re-indexing of semantic chunks within a plane.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planeName: reqStr(),
    chunkCount: reqInt(),
    coverageRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateIdentityScheme = defineCreateObjectAction({
  objectType: objIdentityScheme,
  apiName: "rotate-identity-scheme",
  displayName: "Rotate Identity Scheme",
  description: "Rotate the key material for an identity scheme and update activation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    schemeName: reqStr(),
    keyLengthBits: reqInt(),
    isHostScoped: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
