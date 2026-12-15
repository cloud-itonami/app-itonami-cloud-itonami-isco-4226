import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordReceptionDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedBy: {
      displayName: 'ApprovedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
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
    governanceId: {
      displayName: 'GovernanceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    linkedGovernanceId: {
      displayName: 'LinkedGovernanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanApproval: {
      displayName: 'RequiresHumanApproval';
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
   * Log the final disposition (commit, hold, or reject) after governance, including human-approval interrupt status.
   */
  export interface Params {
    readonly approvedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly linkedGovernanceId: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanApproval: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the final disposition (commit, hold, or reject) after governance, including human-approval interrupt status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordReceptionDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordReceptionDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the final disposition (commit, hold, or reject) after governance, including human-approval interrupt status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvedBy]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [governanceId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} linkedGovernanceId
 * @param {ActionParam.PrimitiveType<"boolean">} requiresHumanApproval
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordReceptionDecision extends ActionDefinition<recordReceptionDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordReceptionDecision';
    description: 'Log the final disposition (commit, hold, or reject) after governance, including human-approval interrupt status.';
    displayName: 'Record Reception Decision';
    modifiedEntities: {
      ReceptionDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: recordReceptionDecision.ParamsDefinition;
    rid: 'ri.action.record-reception-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-reception-decision';

    signatures: recordReceptionDecision.Signatures;
  };
  apiName: 'recordReceptionDecision';
  type: 'action';
  unsanitizedApiName: 'record-reception-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordReceptionDecision: recordReceptionDecision = {
  apiName: 'recordReceptionDecision',
  type: 'action',
  unsanitizedApiName: 'record-reception-decision',
  osdkMetadata: $osdkMetadata,
};
