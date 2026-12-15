export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7120" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-712-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isic7120technicaltesting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7120" as const;
export const ONTOLOGY_DISPLAY_NAME = "Technical Testing & Analysis Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 7120 technical-testing and analysis engagements covering intake, accreditation, instrument calibration, and certification issuance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-7120-technical-testing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngagementIntake": "entityId",
  "AccreditationRecord": "entityId",
  "InstrumentCalibration": "entityId",
  "TestResult": "entityId",
  "CertificationIssuance": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-engagement-intake": {
    "objectType": "EngagementIntake",
    "primaryKey": "entityId"
  },
  "validate-accreditation-status": {
    "objectType": "AccreditationRecord",
    "primaryKey": "entityId"
  },
  "run-calibration-screening": {
    "objectType": "InstrumentCalibration",
    "primaryKey": "entityId"
  },
  "record-test-outcome": {
    "objectType": "TestResult",
    "primaryKey": "entityId"
  },
  "issue-certification": {
    "objectType": "CertificationIssuance",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
