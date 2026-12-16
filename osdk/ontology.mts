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

export const objSchemaTable = defineObject({
  apiName: "SchemaTable",
  displayName: "Schema Table",
  pluralDisplayName: "Schema Tables",
  description: "A table definition within a Kohori schema model, representing a database table with typed columns and optional RLS policies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tableName: str(),
    columnCount: int(),
    hasRlsPolicy: bool(),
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

export const objColumnDefinition = defineObject({
  apiName: "ColumnDefinition",
  displayName: "Column Definition",
  pluralDisplayName: "Column Definitions",
  description: "A single column within a Kohori schema table, carrying data type, constraints, and defaults.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    columnName: str(),
    dataType: str(),
    isPrimaryKey: bool(),
    isNotNull: bool(),
    isUnique: bool(),
    defaultExpression: str(),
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

export const objRlsPolicy = defineObject({
  apiName: "RlsPolicy",
  displayName: "Row-Level Security Policy",
  pluralDisplayName: "Row-Level Security Policys",
  description: "A PostgreSQL Row-Level Security policy definition embedded in a Kohori schema model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyType: str(),
    usingExpression: str(),
    withCheckExpression: str(),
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

export const objMigrationArtifact = defineObject({
  apiName: "MigrationArtifact",
  displayName: "Migration Artifact",
  pluralDisplayName: "Migration Artifacts",
  description: "A versioned migration generated from schema changes, containing SQL DDL statements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationVersion: int(),
    upSql: str(),
    downSql: str(),
    generatedAt: ts(),
    isApplied: bool(),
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

export const objSchemaDiff = defineObject({
  apiName: "SchemaDiff",
  displayName: "Schema Diff",
  pluralDisplayName: "Schema Diffs",
  description: "A computed diff between two schema states, representing structural changes for migration generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    addedTables: int(),
    removedTables: int(),
    modifiedColumns: int(),
    hasBreakingChange: bool(),
    computedAt: ts(),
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

export const objSecurityContext = defineObject({
  apiName: "SecurityContext",
  displayName: "Security Context",
  pluralDisplayName: "Security Contexts",
  description: "A runtime security context used to evaluate RLS policy expressions against the current session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionUserId: str(),
    sessionRoles: str(),
    isSuperuser: bool(),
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

export const linkTableContainsColumn = defineLink({
  apiName: "tableContainsColumn",
  one: {
    object: objSchemaTable,
    metadata: {
      apiName: "columns",
      displayName: "columns",
      pluralDisplayName: "columns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColumnDefinition,
    metadata: {
      apiName: "parentTable",
      displayName: "parentTable",
      pluralDisplayName: "parentTable",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTableHasRlsPolicy = defineLink({
  apiName: "tableHasRlsPolicy",
  one: {
    object: objSchemaTable,
    metadata: {
      apiName: "rlsPolicies",
      displayName: "rlsPolicies",
      pluralDisplayName: "rlsPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRlsPolicy,
    metadata: {
      apiName: "parentTable",
      displayName: "parentTable",
      pluralDisplayName: "parentTable",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationFromSchemaDiff = defineLink({
  apiName: "migrationFromSchemaDiff",
  one: {
    object: objSchemaDiff,
    metadata: {
      apiName: "generatedMigrations",
      displayName: "generatedMigrations",
      pluralDisplayName: "generatedMigrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationArtifact,
    metadata: {
      apiName: "sourceDiff",
      displayName: "sourceDiff",
      pluralDisplayName: "sourceDiff",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSecurityContextEvaluatesPolicy = defineLink({
  apiName: "securityContextEvaluatesPolicy",
  one: {
    object: objSecurityContext,
    metadata: {
      apiName: "evaluatedPolicies",
      displayName: "evaluatedPolicies",
      pluralDisplayName: "evaluatedPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRlsPolicy,
    metadata: {
      apiName: "evaluatingContext",
      displayName: "evaluatingContext",
      pluralDisplayName: "evaluatingContext",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSchemaDiffComparesTables = defineLink({
  apiName: "schemaDiffComparesTables",
  one: {
    object: objSchemaDiff,
    metadata: {
      apiName: "comparedTables",
      displayName: "comparedTables",
      pluralDisplayName: "comparedTables",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchemaTable,
    metadata: {
      apiName: "sourceDiff",
      displayName: "sourceDiff",
      pluralDisplayName: "sourceDiff",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kohoriSchemaModelingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kohoriSchemaModelingGovernedRecords",
      displayName: "kohoriSchemaModelingGovernedRecords",
      pluralDisplayName: "kohoriSchemaModelingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchemaTable,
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
  apiName: "kohoriSchemaModelingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kohoriSchemaModelingDomainItems",
      displayName: "kohoriSchemaModelingDomainItems",
      pluralDisplayName: "kohoriSchemaModelingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchemaTable,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateSchemaTable = defineCreateObjectAction({
  objectType: objSchemaTable,
  apiName: "create-schema-table",
  displayName: "Create Schema Table",
  description: "Creates a new schema table definition within the Kohori model with initial column structure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tableName: reqStr(),
    columnCount: reqInt(),
    hasRlsPolicy: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttachRlsPolicy = defineCreateObjectAction({
  objectType: objRlsPolicy,
  apiName: "attach-rls-policy",
  displayName: "Attach RLS Policy",
  description: "Attaches a new Row-Level Security policy to an existing schema table definition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    policyType: reqStr(),
    usingExpression: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateMigration = defineCreateObjectAction({
  objectType: objMigrationArtifact,
  apiName: "generate-migration",
  displayName: "Generate Migration",
  description: "Generates a versioned SQL migration artifact from the current schema diff state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationVersion: reqInt(),
    upSql: reqStr(),
    downSql: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeSchemaDiff = defineCreateObjectAction({
  objectType: objSchemaDiff,
  apiName: "compute-schema-diff",
  displayName: "Compute Schema Diff",
  description: "Computes a structural diff between two schema states to identify required migrations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    addedTables: reqInt(),
    removedTables: reqInt(),
    modifiedColumns: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEstablishSecurityContext = defineCreateObjectAction({
  objectType: objSecurityContext,
  apiName: "establish-security-context",
  displayName: "Establish Security Context",
  description: "Establishes a runtime security context for evaluating RLS policy expressions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionUserId: reqStr(),
    sessionRoles: reqStr(),
    isSuperuser: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
