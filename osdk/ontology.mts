import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProcurementOrgan = defineObject({
  apiName: "ProcurementOrgan",
  displayName: "Procurement Organ",
  pluralDisplayName: "Procurement Organs",
  description: "A statutory body within Burundi's three-way procurement split: CGMP (passation), DNCMP (contrôle), or ARMP (régulation).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orgCode: str(),
    statutoryRole: str(),
    legalBasis: str(),
    isActive: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommercialRegistryEntry = defineObject({
  apiName: "CommercialRegistryEntry",
  displayName: "Commercial Registry Entry",
  pluralDisplayName: "Commercial Registry Entrys",
  description: "A registration record in Burundi's Registre du Commerce et des Sociétés (RCS) with associated NIF from OBR.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rcsNumber: str(),
    nifNumber: str(),
    legalForm: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the market-entry compliance workflow for a supplier or bidder operating in Burundi's public procurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A specific legal provision from Burundi's Code des Marchés Publics or related statutes relevant to market-entry compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provisionReference: str(),
    chapter: str(),
    isMandatory: bool(),
    sanctionType: str(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceActor = defineObject({
  apiName: "ComplianceActor",
  displayName: "Compliance Actor",
  pluralDisplayName: "Compliance Actors",
  description: "A registered supplier, bidder, or economic operator seeking market-entry authorization under Burundi's public procurement framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    registrationRef: str(),
    riskTier: str(),
    lastAssessedAt: ts(),
    isDebarred: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDirective = defineObject({
  apiName: "GovernanceDirective",
  displayName: "Governance Directive",
  pluralDisplayName: "Governance Directives",
  description: "A policy-level directive issued by ARMP or another procurement organ to govern market-entry operations or resolve disputes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveCode: str(),
    issuingOrgan: str(),
    directiveType: str(),
    issuedAt: ts(),
    isEnforceable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrganOverseesPhase = defineLink({
  apiName: "organOverseesPhase",
  one: {
    object: objProcurementOrgan,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "overseeingOrgan",
      displayName: "overseeingOrgan",
      pluralDisplayName: "overseeingOrgan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryBelongsToActor = defineLink({
  apiName: "registryEntryBelongsToActor",
  one: {
    object: objCommercialRegistryEntry,
    metadata: {
      apiName: "actors",
      displayName: "actors",
      pluralDisplayName: "actors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceActor,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorSubjectToProvision = defineLink({
  apiName: "actorSubjectToProvision",
  one: {
    object: objComplianceActor,
    metadata: {
      apiName: "applicableProvisions",
      displayName: "applicableProvisions",
      pluralDisplayName: "applicableProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "subjectActor",
      displayName: "subjectActor",
      pluralDisplayName: "subjectActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganIssuesDirective = defineLink({
  apiName: "organIssuesDirective",
  one: {
    object: objProcurementOrgan,
    metadata: {
      apiName: "directives",
      displayName: "directives",
      pluralDisplayName: "directives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "issuingOrganRef4",
      displayName: "issuingOrganRef4",
      pluralDisplayName: "issuingOrganRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDirectiveGovernsPhase = defineLink({
  apiName: "directiveGovernsPhase",
  one: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governingDirective",
      displayName: "governingDirective",
      pluralDisplayName: "governingDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCommercialEntity = defineCreateObjectAction({
  objectType: objCommercialRegistryEntry,
  apiName: "register-commercial-entity",
  displayName: "Register Commercial Entity",
  description: "Create or update a new RCS/NIF registration record for a Burundian commercial entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rcsNumber: reqStr(),
    nifNumber: reqStr(),
    legalForm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "initiate-market-entry-phase",
  displayName: "Initiate Market-Entry Phase",
  description: "Open a new compliance phase for a supplier's market-entry workflow under the applicable procurement organ.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseCode: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessActorCompliance = defineCreateObjectAction({
  objectType: objComplianceActor,
  apiName: "assess-actor-compliance",
  displayName: "Assess Actor Compliance",
  description: "Run a compliance assessment against applicable statute provisions and update the actor's risk tier and score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    registrationRef: reqStr(),
    riskTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernanceDirective = defineCreateObjectAction({
  objectType: objGovernanceDirective,
  apiName: "issue-governance-directive",
  displayName: "Issue Governance Directive",
  description: "Record a new regulatory, sanction, or dispute-resolution directive issued by a procurement organ.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveCode: reqStr(),
    issuingOrgan: reqStr(),
    directiveType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDebarActor = defineCreateObjectAction({
  objectType: objComplianceActor,
  apiName: "debar-actor",
  displayName: "Debar Actor",
  description: "Set the debarment flag on a compliance actor and record the associated sanction directive.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    registrationRef: reqStr(),
    riskTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
