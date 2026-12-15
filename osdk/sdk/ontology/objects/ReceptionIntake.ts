import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReceptionAdvice } from './ReceptionAdvice.js';
import type { ReceptionAuditLedger } from './ReceptionAuditLedger.js';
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

export namespace ReceptionIntake {
  export type PropertyKeys =
    | 'capturedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeId'
    | 'isUrgent'
    | 'requestedSlotEnd'
    | 'requestedSlotStart'
    | 'requesterName'
    | 'requestType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly intakeRecord: ReceptionAdvice.ObjectSet;
    readonly intakeRecordViaIntakeHasAuditTrail: ReceptionAuditLedger.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapturedAt'
     */
    readonly capturedAt: $PropType['timestamp'] | undefined;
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
    readonly intakeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsUrgent'
     */
    readonly isUrgent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedSlotEnd'
     */
    readonly requestedSlotEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedSlotStart'
     */
    readonly requestedSlotStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequesterName'
     */
    readonly requesterName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestType'
     */
    readonly requestType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ReceptionIntake, ReceptionIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceptionIntake.Props = keyof ReceptionIntake.Props,
  > = $Osdk.Instance<ReceptionIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceptionIntake.Props = keyof ReceptionIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReceptionIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReceptionIntake';
  primaryKeyApiName: 'intakeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReceptionIntake.ObjectSet;
    props: ReceptionIntake.Props;
    linksType: ReceptionIntake.Links;
    strictProps: ReceptionIntake.StrictProps;
    requiredProps: 'intakeId';
    apiName: 'ReceptionIntake';
    description: 'An incoming booking request or inquiry captured at the reception desk, representing the first node of the langgraph StateGraph.';
    displayName: 'Reception Intake';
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
      intakeRecord: $ObjectMetadata.Link<ReceptionAdvice, true>;
      intakeRecordViaIntakeHasAuditTrail: $ObjectMetadata.Link<ReceptionAuditLedger, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'intakeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapturedAt'
       */
      capturedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      intakeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsUrgent'
       */
      isUrgent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedSlotEnd'
       */
      requestedSlotEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedSlotStart'
       */
      requestedSlotStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequesterName'
       */
      requesterName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestType'
       */
      requestType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ReceptionIntake';
    status: 'ACTIVE';
    titleProperty: 'intakeId';
    type: 'object';
    visibility: undefined;
  };
}

export const ReceptionIntake = {
  type: 'object',
  apiName: 'ReceptionIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'intakeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReceptionIntake',
  },
} satisfies ReceptionIntake & { internalDoNotUseMetadata: { rid: string } } as ReceptionIntake;
