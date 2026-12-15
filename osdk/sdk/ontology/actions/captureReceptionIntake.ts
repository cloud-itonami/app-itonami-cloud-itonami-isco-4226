import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureReceptionIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requestedSlotEnd: {
      displayName: 'RequestedSlotEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requestedSlotStart: {
      displayName: 'RequestedSlotStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requesterName: {
      displayName: 'RequesterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestType: {
      displayName: 'RequestType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new ReceptionIntake record when a booking request or inquiry arrives at the desk.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requestedSlotEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requestedSlotStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly requesterName: ActionParam.PrimitiveType<'string'>;

    readonly requestType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new ReceptionIntake record when a booking request or inquiry arrives at the desk.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureReceptionIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureReceptionIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new ReceptionIntake record when a booking request or inquiry arrives at the desk.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedSlotEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} requestedSlotStart
 * @param {ActionParam.PrimitiveType<"string">} requesterName
 * @param {ActionParam.PrimitiveType<"string">} requestType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureReceptionIntake extends ActionDefinition<captureReceptionIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureReceptionIntake';
    description: 'Create a new ReceptionIntake record when a booking request or inquiry arrives at the desk.';
    displayName: 'Capture Reception Intake';
    modifiedEntities: {
      ReceptionIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: captureReceptionIntake.ParamsDefinition;
    rid: 'ri.action.capture-reception-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-reception-intake';

    signatures: captureReceptionIntake.Signatures;
  };
  apiName: 'captureReceptionIntake';
  type: 'action';
  unsanitizedApiName: 'capture-reception-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureReceptionIntake: captureReceptionIntake = {
  apiName: 'captureReceptionIntake',
  type: 'action',
  unsanitizedApiName: 'capture-reception-intake',
  osdkMetadata: $osdkMetadata,
};
