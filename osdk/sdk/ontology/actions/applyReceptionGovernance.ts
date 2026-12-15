import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyReceptionGovernance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adviceId: {
      displayName: 'AdviceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    businessRegistered: {
      displayName: 'BusinessRegistered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    collisionDetected: {
      displayName: 'CollisionDetected';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    governanceId: {
      displayName: 'GovernanceId';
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
    governanceVerdict: {
      displayName: 'GovernanceVerdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governedAt: {
      displayName: 'GovernedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    linkedAdviceId: {
      displayName: 'LinkedAdviceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    timeArithmeticValid: {
      displayName: 'TimeArithmeticValid';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Run deterministic validation against the committed calendar, checking for double-booking collisions and time-arithmetic validity.
   */
  export interface Params {
    readonly adviceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly businessRegistered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly collisionDetected: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceVerdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly governedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly linkedAdviceId: ActionParam.PrimitiveType<'string'>;

    readonly timeArithmeticValid: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run deterministic validation against the committed calendar, checking for double-booking collisions and time-arithmetic validity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyReceptionGovernance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyReceptionGovernance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run deterministic validation against the committed calendar, checking for double-booking collisions and time-arithmetic validity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [adviceId]
 * @param {ActionParam.PrimitiveType<"boolean">} [businessRegistered]
 * @param {ActionParam.PrimitiveType<"boolean">} collisionDetected
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governanceVerdict]
 * @param {ActionParam.PrimitiveType<"timestamp">} [governedAt]
 * @param {ActionParam.PrimitiveType<"string">} linkedAdviceId
 * @param {ActionParam.PrimitiveType<"boolean">} timeArithmeticValid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyReceptionGovernance extends ActionDefinition<applyReceptionGovernance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyReceptionGovernance';
    description: 'Run deterministic validation against the committed calendar, checking for double-booking collisions and time-arithmetic validity.';
    displayName: 'Apply Reception Governance';
    modifiedEntities: {
      ReceptionGovernance: {
        created: true;
        modified: false;
      };
    };
    parameters: applyReceptionGovernance.ParamsDefinition;
    rid: 'ri.action.apply-reception-governance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-reception-governance';

    signatures: applyReceptionGovernance.Signatures;
  };
  apiName: 'applyReceptionGovernance';
  type: 'action';
  unsanitizedApiName: 'apply-reception-governance';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyReceptionGovernance: applyReceptionGovernance = {
  apiName: 'applyReceptionGovernance',
  type: 'action',
  unsanitizedApiName: 'apply-reception-governance',
  osdkMetadata: $osdkMetadata,
};
