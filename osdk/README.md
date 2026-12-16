<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/kohori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-kohori-v1`
- **Display Name**: Kohori Schema Modeling Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kohoriSchemaModelingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kohoriSchemaModelingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SchemaTable` (PK: `entityId`) — A table definition within a Kohori schema model, representing a database table with typed columns and optional RLS policies.
- `ColumnDefinition` (PK: `entityId`) — A single column within a Kohori schema table, carrying data type, constraints, and defaults.
- `RlsPolicy` (PK: `entityId`) — A PostgreSQL Row-Level Security policy definition embedded in a Kohori schema model.
- `MigrationArtifact` (PK: `entityId`) — A versioned migration generated from schema changes, containing SQL DDL statements.
- `SchemaDiff` (PK: `entityId`) — A computed diff between two schema states, representing structural changes for migration generation.
- `SecurityContext` (PK: `entityId`) — A runtime security context used to evaluate RLS policy expressions against the current session.
