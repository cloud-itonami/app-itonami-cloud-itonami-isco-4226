import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReceptionAdvice } from './ReceptionAdvice.js';
import type { ReceptionDecision } from './ReceptionDecision.js';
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

export namespace ReceptionGovernance {
  export type PropertyKeys =
    | 'adviceId'
    | 'businessRegistered'
    | 'collisionDetected'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceId'
    | 'governanceStatus'
    | 'governanceVerdict'
    | 'governedAt'
    | 'linkedAdviceId'
    | 'timeArithmeticValid'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governanceRecord: ReceptionDecision.ObjectSet;
    readonly governanceRecords: $SingleLinkAccessor<ReceptionAdvice>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdviceId'
     */
    readonly adviceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BusinessRegistered'
     */
    readonly businessRegistered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CollisionDetected'
     */
    readonly collisionDetected: $PropType['boolean'] | undefined;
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
     *   display name: 'GovernanceId'
     */
    readonly governanceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceVerdict'
     */
    readonly governanceVerdict: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernedAt'
     */
    readonly governedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkedAdviceId'
     */
    readonly linkedAdviceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TimeArithmeticValid'
     */
    readonly timeArithmeticValid: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ReceptionGovernance, ReceptionGovernance.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceptionGovernance.Props = keyof ReceptionGovernance.Props,
  > = $Osdk.Instance<ReceptionGovernance, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceptionGovernance.Props = keyof ReceptionGovernance.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReceptionGovernance extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReceptionGovernance';
  primaryKeyApiName: 'governanceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReceptionGovernance.ObjectSet;
    props: ReceptionGovernance.Props;
    linksType: ReceptionGovernance.Links;
    strictProps: ReceptionGovernance.StrictProps;
    requiredProps: 'governanceId';
    apiName: 'ReceptionGovernance';
    description: 'The governor node output — deterministic validation of the proposed slot against the committed calendar, enforcing no-double-booking and time-arithmetic invariants.';
    displayName: 'Reception Governance';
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
      governanceRecord: $ObjectMetadata.Link<ReceptionDecision, true>;
      governanceRecords: $ObjectMetadata.Link<ReceptionAdvice, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'governanceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdviceId'
       */
      adviceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BusinessRegistered'
       */
      businessRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollisionDetected'
       */
      collisionDetected: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GovernanceId'
       */
      governanceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceVerdict'
       */
      governanceVerdict: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernedAt'
       */
      governedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkedAdviceId'
       */
      linkedAdviceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TimeArithmeticValid'
       */
      timeArithmeticValid: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.ReceptionGovernance';
    status: 'ACTIVE';
    titleProperty: 'governanceId';
    type: 'object';
    visibility: undefined;
  };
}

export const ReceptionGovernance = {
  type: 'object',
  apiName: 'ReceptionGovernance',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'governanceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReceptionGovernance',
  },
} satisfies ReceptionGovernance & { internalDoNotUseMetadata: { rid: string } } as ReceptionGovernance;
