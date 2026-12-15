export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4226" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-422-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityreceptiondesk" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4226" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Reception Desk Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 4226 (Receptionists, general) ontology modeling the langgraph StateGraph pipeline of intake → advise → govern → decide → commit/hold with deterministic no-double-booking enforcement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-reception-desk-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReceptionIntake": "intakeId",
  "ReceptionAdvice": "adviceId",
  "ReceptionGovernance": "governanceId",
  "ReceptionDecision": "decisionId",
  "CommittedBooking": "bookingId",
  "ReceptionAuditLedger": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "capture-reception-intake": {
    "objectType": "ReceptionIntake",
    "primaryKey": "intakeId"
  },
  "generate-reception-advice": {
    "objectType": "ReceptionAdvice",
    "primaryKey": "adviceId"
  },
  "apply-reception-governance": {
    "objectType": "ReceptionGovernance",
    "primaryKey": "governanceId"
  },
  "record-reception-decision": {
    "objectType": "ReceptionDecision",
    "primaryKey": "decisionId"
  },
  "commit-reception-booking": {
    "objectType": "CommittedBooking",
    "primaryKey": "bookingId"
  },
  "append-reception-audit-entry": {
    "objectType": "ReceptionAuditLedger",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
