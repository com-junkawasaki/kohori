export const REPO_FULL_NAME = "com-junkawasaki/kohori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-kohori-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.kohorischemamodeling" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiKohori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kohori Schema Modeling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for modeling Rust-based database schema definitions, migration artifacts, and PostgreSQL Row-Level Security policies managed by the Kohori library." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kohoriSchemaModelingToRepositoryAnchor",
    "fromObject": "SchemaTable",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kohoriSchemaModelingToCanonicalParent",
    "fromObject": "SchemaTable",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/kohori-schema-modeling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SchemaTable": "entityId",
  "ColumnDefinition": "entityId",
  "RlsPolicy": "entityId",
  "MigrationArtifact": "entityId",
  "SchemaDiff": "entityId",
  "SecurityContext": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-schema-table": {
    "objectType": "SchemaTable",
    "primaryKey": "entityId"
  },
  "attach-rls-policy": {
    "objectType": "RlsPolicy",
    "primaryKey": "entityId"
  },
  "generate-migration": {
    "objectType": "MigrationArtifact",
    "primaryKey": "entityId"
  },
  "compute-schema-diff": {
    "objectType": "SchemaDiff",
    "primaryKey": "entityId"
  },
  "establish-security-context": {
    "objectType": "SecurityContext",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
