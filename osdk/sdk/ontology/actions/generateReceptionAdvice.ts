import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateReceptionAdvice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adviceId: {
      displayName: 'AdviceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adviceRationale: {
      displayName: 'AdviceRationale';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    advisedAt: {
      displayName: 'AdvisedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
      nullable: true;
      type: 'string';
    };
    linkedIntakeId: {
      displayName: 'LinkedIntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    slotAvailable: {
      displayName: 'SlotAvailable';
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
   * Produce advisor output for a given intake, including slot availability claim and confidence score.
   */
  export interface Params {
    readonly adviceId: ActionParam.PrimitiveType<'string'>;

    readonly adviceRationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly advisedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly linkedIntakeId: ActionParam.PrimitiveType<'string'>;

    readonly slotAvailable: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce advisor output for a given intake, including slot availability claim and confidence score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateReceptionAdvice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateReceptionAdvice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce advisor output for a given intake, including slot availability claim and confidence score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adviceId
 * @param {ActionParam.PrimitiveType<"string">} [adviceRationale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [advisedAt]
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [intakeId]
 * @param {ActionParam.PrimitiveType<"string">} linkedIntakeId
 * @param {ActionParam.PrimitiveType<"boolean">} slotAvailable
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateReceptionAdvice extends ActionDefinition<generateReceptionAdvice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateReceptionAdvice';
    description: 'Produce advisor output for a given intake, including slot availability claim and confidence score.';
    displayName: 'Generate Reception Advice';
    modifiedEntities: {
      ReceptionAdvice: {
        created: true;
        modified: false;
      };
    };
    parameters: generateReceptionAdvice.ParamsDefinition;
    rid: 'ri.action.generate-reception-advice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-reception-advice';

    signatures: generateReceptionAdvice.Signatures;
  };
  apiName: 'generateReceptionAdvice';
  type: 'action';
  unsanitizedApiName: 'generate-reception-advice';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateReceptionAdvice: generateReceptionAdvice = {
  apiName: 'generateReceptionAdvice',
  type: 'action',
  unsanitizedApiName: 'generate-reception-advice',
  osdkMetadata: $osdkMetadata,
};
