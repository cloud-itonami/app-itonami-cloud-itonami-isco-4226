import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitReceptionBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookedAt: {
      displayName: 'BookedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    linkedDecisionId: {
      displayName: 'LinkedDecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    slotEnd: {
      displayName: 'SlotEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    slotStart: {
      displayName: 'SlotStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Create a confirmed booking on the calendar only when the decision outcome is commit and all invariants pass.
   */
  export interface Params {
    readonly bookedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly bookingId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly linkedDecisionId: ActionParam.PrimitiveType<'string'>;

    readonly slotEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly slotStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a confirmed booking on the calendar only when the decision outcome is commit and all invariants pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitReceptionBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitReceptionBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a confirmed booking on the calendar only when the decision outcome is commit and all invariants pass.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [bookedAt]
 * @param {ActionParam.PrimitiveType<"string">} bookingId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} linkedDecisionId
 * @param {ActionParam.PrimitiveType<"timestamp">} slotEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} slotStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitReceptionBooking extends ActionDefinition<commitReceptionBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitReceptionBooking';
    description: 'Create a confirmed booking on the calendar only when the decision outcome is commit and all invariants pass.';
    displayName: 'Commit Reception Booking';
    modifiedEntities: {
      CommittedBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: commitReceptionBooking.ParamsDefinition;
    rid: 'ri.action.commit-reception-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-reception-booking';

    signatures: commitReceptionBooking.Signatures;
  };
  apiName: 'commitReceptionBooking';
  type: 'action';
  unsanitizedApiName: 'commit-reception-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitReceptionBooking: commitReceptionBooking = {
  apiName: 'commitReceptionBooking',
  type: 'action',
  unsanitizedApiName: 'commit-reception-booking',
  osdkMetadata: $osdkMetadata,
};
