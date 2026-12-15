import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReceptionIntake } from './ReceptionIntake.js';
import type { ReceptionGovernance } from './ReceptionGovernance.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ReceptionAdvice {
  export type PropertyKeys =
    | 'adviceId'
    | 'adviceRationale'
    | 'advisedAt'
    | 'confidenceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeId'
    | 'linkedIntakeId'
    | 'slotAvailable'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly adviceRecord: ReceptionGovernance.ObjectSet;
    readonly adviceRecords: $SingleLinkAccessor<ReceptionIntake>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdviceId'
     */
    readonly adviceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AdviceRationale'
     */
    readonly adviceRationale: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AdvisedAt'
     */
    readonly advisedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkedIntakeId'
     */
    readonly linkedIntakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SlotAvailable'
     */
    readonly slotAvailable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ReceptionAdvice, ReceptionAdvice.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceptionAdvice.Props = keyof ReceptionAdvice.Props,
  > = $Osdk.Instance<ReceptionAdvice, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceptionAdvice.Props = keyof ReceptionAdvice.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReceptionAdvice extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReceptionAdvice';
  primaryKeyApiName: 'adviceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReceptionAdvice.ObjectSet;
    props: ReceptionAdvice.Props;
    linksType: ReceptionAdvice.Links;
    strictProps: ReceptionAdvice.StrictProps;
    requiredProps: 'adviceId';
    apiName: 'ReceptionAdvice';
    description: 'The advisor node output — a recommendation on whether a proposed slot is available, with confidence scoring. Never trusted as authoritative; always subject to governor review.';
    displayName: 'Reception Advice';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      adviceRecord: $ObjectMetadata.Link<ReceptionGovernance, true>;
      adviceRecords: $ObjectMetadata.Link<ReceptionIntake, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'adviceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdviceId'
       */
      adviceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdviceRationale'
       */
      adviceRationale: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdvisedAt'
       */
      advisedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkedIntakeId'
       */
      linkedIntakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlotAvailable'
       */
      slotAvailable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ReceptionAdvice';
    status: 'ACTIVE';
    titleProperty: 'adviceId';
    type: 'object';
    visibility: undefined;
  };
}

export const ReceptionAdvice = {
  type: 'object',
  apiName: 'ReceptionAdvice',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'adviceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReceptionAdvice',
  },
} satisfies ReceptionAdvice & { internalDoNotUseMetadata: { rid: string } } as ReceptionAdvice;
