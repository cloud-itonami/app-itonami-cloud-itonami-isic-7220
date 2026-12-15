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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7220 under ADR-2608130100 and ADR-0093.",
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

export const objStudyIntake = defineObject({
  apiName: "StudyIntake",
  displayName: "Study Intake",
  pluralDisplayName: "Study Intakes",
  description: "A submitted research study proposal or project record entering the ISIC-7220 pipeline for social-sciences-and-humanities research.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    abstract: str(),
    disciplineCode: str(),
    submittedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction research-integrity regulatory assessment record evaluating compliance for a given study.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdiction: str(),
    complianceScore: dbl(),
    findings: str(),
    assessedAt: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReproducibilityScreening = defineObject({
  apiName: "ReproducibilityScreening",
  displayName: "Reproducibility Risk Screening",
  pluralDisplayName: "Reproducibility Risk Screenings",
  description: "Data-reproducibility-risk screening record that evaluates whether study data and methodology can be independently reproduced.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskLevel: str(),
    dataAvailabilityScore: dbl(),
    methodologyClarity: dbl(),
    screenedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEthicsReview = defineObject({
  apiName: "EthicsReview",
  displayName: "Ethics Review",
  pluralDisplayName: "Ethics Reviews",
  description: "Human-subjects-research ethics review record documenting screening and findings for studies involving human participants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewBoardId: str(),
    participantCount: int(),
    consentProtocol: str(),
    reviewedAt: ts(),
    isCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFindingsReport = defineObject({
  apiName: "FindingsReport",
  displayName: "Findings Report",
  pluralDisplayName: "Findings Reports",
  description: "Published findings report for a completed research study, ensuring transparency and data-sovereignty compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationDate: ts(),
    doi: str(),
    dataRepositoryUrl: str(),
    citationCount: int(),
    isPubliclyAccessible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceLedger = defineObject({
  apiName: "GovernanceLedger",
  displayName: "Governance Ledger",
  pluralDisplayName: "Governance Ledgers",
  description: "Immutable audit ledger entry recording governance actions, decisions, and state transitions across the research pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    recordedAt: ts(),
    ledgerHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStudyHasRegulatoryAssessment = defineLink({
  apiName: "studyHasRegulatoryAssessment",
  one: {
    object: objStudyIntake,
    metadata: {
      apiName: "regulatoryAssessments",
      displayName: "regulatoryAssessments",
      pluralDisplayName: "regulatoryAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "studyIntake",
      displayName: "studyIntake",
      pluralDisplayName: "studyIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStudyHasReproducibilityScreening = defineLink({
  apiName: "studyHasReproducibilityScreening",
  one: {
    object: objStudyIntake,
    metadata: {
      apiName: "reproducibilityScreenings",
      displayName: "reproducibilityScreenings",
      pluralDisplayName: "reproducibilityScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReproducibilityScreening,
    metadata: {
      apiName: "studyIntake",
      displayName: "studyIntake",
      pluralDisplayName: "studyIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStudyHasEthicsReview = defineLink({
  apiName: "studyHasEthicsReview",
  one: {
    object: objStudyIntake,
    metadata: {
      apiName: "ethicsReviews",
      displayName: "ethicsReviews",
      pluralDisplayName: "ethicsReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEthicsReview,
    metadata: {
      apiName: "studyIntake",
      displayName: "studyIntake",
      pluralDisplayName: "studyIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStudyProducesFindingsReport = defineLink({
  apiName: "studyProducesFindingsReport",
  one: {
    object: objStudyIntake,
    metadata: {
      apiName: "findingsReports",
      displayName: "findingsReports",
      pluralDisplayName: "findingsReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFindingsReport,
    metadata: {
      apiName: "studyIntake",
      displayName: "studyIntake",
      pluralDisplayName: "studyIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceLedgerCoversStudy = defineLink({
  apiName: "governanceLedgerCoversStudy",
  one: {
    object: objGovernanceLedger,
    metadata: {
      apiName: "coveredStudies",
      displayName: "coveredStudies",
      pluralDisplayName: "coveredStudies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudyIntake,
    metadata: {
      apiName: "governanceLedger",
      displayName: "governanceLedger",
      pluralDisplayName: "governanceLedger",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitStudyIntake = defineCreateObjectAction({
  objectType: objStudyIntake,
  apiName: "submit-study-intake",
  displayName: "Submit Study Intake",
  description: "Creates a new study intake record and initiates the ISIC-7220 research pipeline for social-sciences-and-humanities projects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    abstract: reqStr(),
    disciplineCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "conduct-regulatory-assessment",
  displayName: "Conduct Regulatory Assessment",
  description: "Initiates a per-jurisdiction research-integrity regulatory assessment for a study, evaluating compliance against local governance frameworks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    complianceScore: reqDbl(),
    findings: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenReproducibilityRisk = defineCreateObjectAction({
  objectType: objReproducibilityScreening,
  apiName: "screen-reproducibility-risk",
  displayName: "Screen Reproducibility Risk",
  description: "Runs a data-reproducibility-risk screening on a study to evaluate whether its data and methodology can be independently reproduced.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskLevel: reqStr(),
    dataAvailabilityScore: reqDbl(),
    methodologyClarity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateEthicsReview = defineCreateObjectAction({
  objectType: objEthicsReview,
  apiName: "initiate-ethics-review",
  displayName: "Initiate Ethics Review",
  description: "Triggers a human-subjects-research ethics review screening for studies involving human participants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewBoardId: reqStr(),
    participantCount: reqInt(),
    consentProtocol: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishFindingsReport = defineCreateObjectAction({
  objectType: objFindingsReport,
  apiName: "publish-findings-report",
  displayName: "Publish Findings Report",
  description: "Publishes the final findings report for a completed study, ensuring open-access compliance and data-sovereignty preservation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationDate: reqTs(),
    doi: reqStr(),
    dataRepositoryUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendGovernanceLedgerEntry = defineCreateObjectAction({
  objectType: objGovernanceLedger,
  apiName: "append-governance-ledger-entry",
  displayName: "Append Governance Ledger Entry",
  description: "Records an immutable audit entry in the governance ledger for any state transition or governance decision within the pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
