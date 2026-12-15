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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7120 under ADR-2608130100 and ADR-0093.",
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

export const objEngagementIntake = defineObject({
  apiName: "EngagementIntake",
  displayName: "Engagement Intake",
  pluralDisplayName: "Engagement Intakes",
  description: "A submitted request for technical testing or analysis services under ISIC 7120.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submitterName: str(),
    serviceScope: str(),
    urgencyLevel: int(),
    submittedAt: ts(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccreditationRecord = defineObject({
  apiName: "AccreditationRecord",
  displayName: "Accreditation Record",
  pluralDisplayName: "Accreditation Records",
  description: "Jurisdictional accreditation assessment for a testing laboratory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    labName: str(),
    jurisdictionCode: str(),
    validityMonths: int(),
    issuedAt: ts(),
    isExpired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstrumentCalibration = defineObject({
  apiName: "InstrumentCalibration",
  displayName: "Instrument Calibration",
  pluralDisplayName: "Instrument Calibrations",
  description: "Calibration screening record for test instruments used in ISIC 7120 engagements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instrumentModel: str(),
    calibrationStandard: str(),
    deviationPercent: dbl(),
    lastCalibratedAt: ts(),
    isPass: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestResult = defineObject({
  apiName: "TestResult",
  displayName: "Test Result",
  pluralDisplayName: "Test Results",
  description: "Individual test outcome produced during a technical testing engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testMethod: str(),
    measuredValue: dbl(),
    uncertaintyBudget: dbl(),
    executedAt: ts(),
    isConforming: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationIssuance = defineObject({
  apiName: "CertificationIssuance",
  displayName: "Certification Issuance",
  pluralDisplayName: "Certification Issuances",
  description: "Final certification document issued upon completion of a testing engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuingAuthority: str(),
    validityDays: int(),
    issuedAt: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable audit trail entry recording governance actions across the testing pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorIdentity: str(),
    actionType: str(),
    recordCount: int(),
    occurredAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeToAccreditation = defineLink({
  apiName: "intakeToAccreditation",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "accreditations",
      displayName: "accreditations",
      pluralDisplayName: "accreditations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccreditationRecord,
    metadata: {
      apiName: "intake",
      displayName: "intake",
      pluralDisplayName: "intake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAccreditationToCalibration = defineLink({
  apiName: "accreditationToCalibration",
  one: {
    object: objAccreditationRecord,
    metadata: {
      apiName: "calibrations",
      displayName: "calibrations",
      pluralDisplayName: "calibrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstrumentCalibration,
    metadata: {
      apiName: "accreditation",
      displayName: "accreditation",
      pluralDisplayName: "accreditation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCalibrationToTestResult = defineLink({
  apiName: "calibrationToTestResult",
  one: {
    object: objInstrumentCalibration,
    metadata: {
      apiName: "testResults",
      displayName: "testResults",
      pluralDisplayName: "testResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestResult,
    metadata: {
      apiName: "calibration",
      displayName: "calibration",
      pluralDisplayName: "calibration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestResultToCertification = defineLink({
  apiName: "testResultToCertification",
  one: {
    object: objTestResult,
    metadata: {
      apiName: "certifications",
      displayName: "certifications",
      pluralDisplayName: "certifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationIssuance,
    metadata: {
      apiName: "testResult",
      displayName: "testResult",
      pluralDisplayName: "testResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCertificationToAuditEntry = defineLink({
  apiName: "certificationToAuditEntry",
  one: {
    object: objCertificationIssuance,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "certification",
      displayName: "certification",
      pluralDisplayName: "certification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitEngagementIntake = defineCreateObjectAction({
  objectType: objEngagementIntake,
  apiName: "submit-engagement-intake",
  displayName: "Submit Engagement Intake",
  description: "Creates a new engagement intake record and triggers accreditation verification workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submitterName: reqStr(),
    serviceScope: reqStr(),
    urgencyLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateAccreditationStatus = defineCreateObjectAction({
  objectType: objAccreditationRecord,
  apiName: "validate-accreditation-status",
  displayName: "Validate Accreditation Status",
  description: "Checks whether a laboratory's accreditation is current and renews if within grace period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    labName: reqStr(),
    jurisdictionCode: reqStr(),
    validityMonths: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunCalibrationScreening = defineCreateObjectAction({
  objectType: objInstrumentCalibration,
  apiName: "run-calibration-screening",
  displayName: "Run Calibration Screening",
  description: "Executes instrument calibration screening against the applicable standard and records deviation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instrumentModel: reqStr(),
    calibrationStandard: reqStr(),
    deviationPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTestOutcome = defineCreateObjectAction({
  objectType: objTestResult,
  apiName: "record-test-outcome",
  displayName: "Record Test Outcome",
  description: "Logs a test execution result with measured value, uncertainty budget, and conformance flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testMethod: reqStr(),
    measuredValue: reqDbl(),
    uncertaintyBudget: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCertification = defineCreateObjectAction({
  objectType: objCertificationIssuance,
  apiName: "issue-certification",
  displayName: "Issue Certification",
  description: "Generates and issues a certification document when all linked test results conform.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuingAuthority: reqStr(),
    validityDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable, cryptographically verifiable entry to the governance audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorIdentity: reqStr(),
    actionType: reqStr(),
    recordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
