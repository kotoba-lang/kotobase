import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace retractDatom {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attribute: {
      displayName: 'Attribute';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    committedAt: {
      displayName: 'CommittedAt';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    retracted: {
      displayName: 'Retracted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    txIndex: {
      displayName: 'TxIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    value: {
      displayName: 'Value';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a datom as retracted within the Datomic-shaped database layer.
   */
  export interface Params {
    readonly attribute: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly committedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly retracted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly txIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly value: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a datom as retracted within the Datomic-shaped database layer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: retractDatom.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<retractDatom.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a datom as retracted within the Datomic-shaped database layer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attribute
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [committedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [retracted]
 * @param {ActionParam.PrimitiveType<"integer">} txIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} value
 */
export interface retractDatom extends ActionDefinition<retractDatom.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'retractDatom';
    description: 'Mark a datom as retracted within the Datomic-shaped database layer.';
    displayName: 'Retract Datom';
    modifiedEntities: {
      DatomRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: retractDatom.ParamsDefinition;
    rid: 'ri.action.retract-datom';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'retract-datom';

    signatures: retractDatom.Signatures;
  };
  apiName: 'retractDatom';
  type: 'action';
  unsanitizedApiName: 'retract-datom';
  osdkMetadata: typeof $osdkMetadata;
}

export const retractDatom: retractDatom = {
  apiName: 'retractDatom',
  type: 'action',
  unsanitizedApiName: 'retract-datom',
  osdkMetadata: $osdkMetadata,
};
