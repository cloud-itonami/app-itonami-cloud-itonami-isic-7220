import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateEthicsReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentProtocol: {
      displayName: 'ConsentProtocol';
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
    isCleared: {
      displayName: 'IsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    participantCount: {
      displayName: 'ParticipantCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reviewBoardId: {
      displayName: 'ReviewBoardId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: true;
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
   * Triggers a human-subjects-research ethics review screening for studies involving human participants.
   */
  export interface Params {
    readonly consentProtocol: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly participantCount: ActionParam.PrimitiveType<'integer'>;

    readonly reviewBoardId: ActionParam.PrimitiveType<'string'>;

    readonly reviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a human-subjects-research ethics review screening for studies involving human participants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateEthicsReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateEthicsReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a human-subjects-research ethics review screening for studies involving human participants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentProtocol
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCleared]
 * @param {ActionParam.PrimitiveType<"integer">} participantCount
 * @param {ActionParam.PrimitiveType<"string">} reviewBoardId
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateEthicsReview extends ActionDefinition<initiateEthicsReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateEthicsReview';
    description: 'Triggers a human-subjects-research ethics review screening for studies involving human participants.';
    displayName: 'Initiate Ethics Review';
    modifiedEntities: {
      EthicsReview: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateEthicsReview.ParamsDefinition;
    rid: 'ri.action.initiate-ethics-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-ethics-review';

    signatures: initiateEthicsReview.Signatures;
  };
  apiName: 'initiateEthicsReview';
  type: 'action';
  unsanitizedApiName: 'initiate-ethics-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateEthicsReview: initiateEthicsReview = {
  apiName: 'initiateEthicsReview',
  type: 'action',
  unsanitizedApiName: 'initiate-ethics-review',
  osdkMetadata: $osdkMetadata,
};
