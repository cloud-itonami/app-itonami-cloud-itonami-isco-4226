import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendReceptionAuditEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorIdentity: {
      displayName: 'ActorIdentity';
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
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    linkedIntakeId: {
      displayName: 'LinkedIntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    stateTransition: {
      displayName: 'StateTransition';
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
   * Record an immutable state-transition entry in the audit ledger for traceability.
   */
  export interface Params {
    readonly actorIdentity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly linkedIntakeId: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly stateTransition: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an immutable state-transition entry in the audit ledger for traceability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendReceptionAuditEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendReceptionAuditEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an immutable state-transition entry in the audit ledger for traceability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorIdentity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [intakeId]
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"string">} linkedIntakeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} stateTransition
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendReceptionAuditEntry extends ActionDefinition<appendReceptionAuditEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendReceptionAuditEntry';
    description: 'Record an immutable state-transition entry in the audit ledger for traceability.';
    displayName: 'Append Reception Audit Entry';
    modifiedEntities: {
      ReceptionAuditLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: appendReceptionAuditEntry.ParamsDefinition;
    rid: 'ri.action.append-reception-audit-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-reception-audit-entry';

    signatures: appendReceptionAuditEntry.Signatures;
  };
  apiName: 'appendReceptionAuditEntry';
  type: 'action';
  unsanitizedApiName: 'append-reception-audit-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendReceptionAuditEntry: appendReceptionAuditEntry = {
  apiName: 'appendReceptionAuditEntry',
  type: 'action',
  unsanitizedApiName: 'append-reception-audit-entry',
  osdkMetadata: $osdkMetadata,
};
