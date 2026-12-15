export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7220" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-722-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rdsocialsciencesisic7220" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7220" as const;
export const ONTOLOGY_DISPLAY_NAME = "Research & Experimental Development Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 7220 — research and experimental development on social sciences and humanities — covering study intake, regulatory assessment, reproducibility screening, ethics review, and fin" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rd-social-sciences-isic-7220-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StudyIntake": "entityId",
  "RegulatoryAssessment": "entityId",
  "ReproducibilityScreening": "entityId",
  "EthicsReview": "entityId",
  "FindingsReport": "entityId",
  "GovernanceLedger": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-study-intake": {
    "objectType": "StudyIntake",
    "primaryKey": "entityId"
  },
  "conduct-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "screen-reproducibility-risk": {
    "objectType": "ReproducibilityScreening",
    "primaryKey": "entityId"
  },
  "initiate-ethics-review": {
    "objectType": "EthicsReview",
    "primaryKey": "entityId"
  },
  "publish-findings-report": {
    "objectType": "FindingsReport",
    "primaryKey": "entityId"
  },
  "append-governance-ledger-entry": {
    "objectType": "GovernanceLedger",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
