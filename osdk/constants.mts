export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-bdi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.burundimarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Bdi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Burundi Public-Sector Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Burundi's three-way procurement split (CGMP passation, DNCMP contrôle, ARMP régulation) with RCS/NIF registration, statute compliance, and market-entry phase tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/burundi-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementOrgan": "entityId",
  "CommercialRegistryEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "StatuteProvision": "entityId",
  "ComplianceActor": "entityId",
  "GovernanceDirective": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-commercial-entity": {
    "objectType": "CommercialRegistryEntry",
    "primaryKey": "entityId"
  },
  "initiate-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "assess-actor-compliance": {
    "objectType": "ComplianceActor",
    "primaryKey": "entityId"
  },
  "issue-governance-directive": {
    "objectType": "GovernanceDirective",
    "primaryKey": "entityId"
  },
  "debar-actor": {
    "objectType": "ComplianceActor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
