import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4226 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objReceptionIntake = defineObject({
  apiName: "ReceptionIntake",
  displayName: "Reception Intake",
  pluralDisplayName: "Reception Intakes",
  description: "An incoming booking request or inquiry captured at the reception desk, representing the first node of the langgraph StateGraph.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    requesterName: str(),
    requestType: str(),
    requestedSlotStart: ts(),
    requestedSlotEnd: ts(),
    capturedAt: ts(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReceptionAdvice = defineObject({
  apiName: "ReceptionAdvice",
  displayName: "Reception Advice",
  pluralDisplayName: "Reception Advices",
  description: "The advisor node output — a recommendation on whether a proposed slot is available, with confidence scoring. Never trusted as authoritative; always subject to governor review.",
  primaryKeyPropertyApiName: "adviceId",
  titlePropertyApiName: "adviceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    adviceId: str(),
    linkedIntakeId: str(),
    slotAvailable: bool(),
    confidenceScore: dbl(),
    adviceRationale: str(),
    advisedAt: ts(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReceptionGovernance = defineObject({
  apiName: "ReceptionGovernance",
  displayName: "Reception Governance",
  pluralDisplayName: "Reception Governances",
  description: "The governor node output — deterministic validation of the proposed slot against the committed calendar, enforcing no-double-booking and time-arithmetic invariants.",
  primaryKeyPropertyApiName: "governanceId",
  titlePropertyApiName: "governanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governanceId: str(),
    linkedAdviceId: str(),
    collisionDetected: bool(),
    timeArithmeticValid: bool(),
    businessRegistered: bool(),
    governanceVerdict: str(),
    governedAt: ts(),
    adviceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReceptionDecision = defineObject({
  apiName: "ReceptionDecision",
  displayName: "Reception Decision",
  pluralDisplayName: "Reception Decisions",
  description: "The decide node — final disposition of the intake after governance, including human-approval interrupt when required.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    linkedGovernanceId: str(),
    decisionOutcome: str(),
    requiresHumanApproval: bool(),
    approvedBy: str(),
    decidedAt: ts(),
    governanceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommittedBooking = defineObject({
  apiName: "CommittedBooking",
  displayName: "Committed Booking",
  pluralDisplayName: "Committed Bookings",
  description: "A confirmed appointment slot on the calendar, created only after a decision reaches commit. The governor checks new proposals against this record deterministically.",
  primaryKeyPropertyApiName: "bookingId",
  titlePropertyApiName: "bookingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookingId: str(),
    linkedDecisionId: str(),
    slotStart: ts(),
    slotEnd: ts(),
    bookedAt: ts(),
    isActive: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReceptionAuditLedger = defineObject({
  apiName: "ReceptionAuditLedger",
  displayName: "Reception Audit Ledger",
  pluralDisplayName: "Reception Audit Ledgers",
  description: "An immutable audit entry recording state transitions in the langgraph pipeline, required by the ISCO-08 4226 governance specification.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    linkedIntakeId: str(),
    stateTransition: str(),
    actorIdentity: str(),
    recordedAt: ts(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeHasAdvice = defineLink({
  apiName: "intakeHasAdvice",
  one: {
    object: objReceptionIntake,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReceptionAdvice,
    metadata: {
      apiName: "adviceRecords",
      displayName: "adviceRecords",
      pluralDisplayName: "adviceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkAdviceReviewedByGovernance = defineLink({
  apiName: "adviceReviewedByGovernance",
  one: {
    object: objReceptionAdvice,
    metadata: {
      apiName: "adviceRecord",
      displayName: "adviceRecord",
      pluralDisplayName: "adviceRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReceptionGovernance,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "adviceId",
});

export const linkGovernanceYieldsDecision = defineLink({
  apiName: "governanceYieldsDecision",
  one: {
    object: objReceptionGovernance,
    metadata: {
      apiName: "governanceRecord",
      displayName: "governanceRecord",
      pluralDisplayName: "governanceRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReceptionDecision,
    metadata: {
      apiName: "decisionRecords",
      displayName: "decisionRecords",
      pluralDisplayName: "decisionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governanceId",
});

export const linkDecisionCommitsBooking = defineLink({
  apiName: "decisionCommitsBooking",
  one: {
    object: objReceptionDecision,
    metadata: {
      apiName: "decisionRecord",
      displayName: "decisionRecord",
      pluralDisplayName: "decisionRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommittedBooking,
    metadata: {
      apiName: "bookingRecords",
      displayName: "bookingRecords",
      pluralDisplayName: "bookingRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkIntakeHasAuditTrail = defineLink({
  apiName: "intakeHasAuditTrail",
  one: {
    object: objReceptionIntake,
    metadata: {
      apiName: "intakeRecordViaIntakeHasAuditTrail",
      displayName: "intakeRecordViaIntakeHasAuditTrail",
      pluralDisplayName: "intakeRecordViaIntakeHasAuditTrail",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReceptionAuditLedger,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const actionCaptureReceptionIntake = defineCreateObjectAction({
  objectType: objReceptionIntake,
  apiName: "capture-reception-intake",
  displayName: "Capture Reception Intake",
  description: "Create a new ReceptionIntake record when a booking request or inquiry arrives at the desk.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    requesterName: reqStr(),
    requestType: reqStr(),
    requestedSlotStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateReceptionAdvice = defineCreateObjectAction({
  objectType: objReceptionAdvice,
  apiName: "generate-reception-advice",
  displayName: "Generate Reception Advice",
  description: "Produce advisor output for a given intake, including slot availability claim and confidence score.",
  status: "active",
  parameterConfiguration: {
    adviceId: reqStr(),
    linkedIntakeId: reqStr(),
    slotAvailable: reqBool(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyReceptionGovernance = defineCreateObjectAction({
  objectType: objReceptionGovernance,
  apiName: "apply-reception-governance",
  displayName: "Apply Reception Governance",
  description: "Run deterministic validation against the committed calendar, checking for double-booking collisions and time-arithmetic validity.",
  status: "active",
  parameterConfiguration: {
    governanceId: reqStr(),
    linkedAdviceId: reqStr(),
    collisionDetected: reqBool(),
    timeArithmeticValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordReceptionDecision = defineCreateObjectAction({
  objectType: objReceptionDecision,
  apiName: "record-reception-decision",
  displayName: "Record Reception Decision",
  description: "Log the final disposition (commit, hold, or reject) after governance, including human-approval interrupt status.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    linkedGovernanceId: reqStr(),
    decisionOutcome: reqStr(),
    requiresHumanApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitReceptionBooking = defineCreateObjectAction({
  objectType: objCommittedBooking,
  apiName: "commit-reception-booking",
  displayName: "Commit Reception Booking",
  description: "Create a confirmed booking on the calendar only when the decision outcome is commit and all invariants pass.",
  status: "active",
  parameterConfiguration: {
    bookingId: reqStr(),
    linkedDecisionId: reqStr(),
    slotStart: reqTs(),
    slotEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendReceptionAuditEntry = defineCreateObjectAction({
  objectType: objReceptionAuditLedger,
  apiName: "append-reception-audit-entry",
  displayName: "Append Reception Audit Entry",
  description: "Record an immutable state-transition entry in the audit ledger for traceability.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    linkedIntakeId: reqStr(),
    stateTransition: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
