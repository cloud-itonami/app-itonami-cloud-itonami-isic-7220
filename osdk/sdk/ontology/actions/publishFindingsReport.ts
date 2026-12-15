import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishFindingsReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citationCount: {
      displayName: 'CitationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataRepositoryUrl: {
      displayName: 'DataRepositoryUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    doi: {
      displayName: 'Doi';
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
    isPubliclyAccessible: {
      displayName: 'IsPubliclyAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationDate: {
      displayName: 'PublicationDate';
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
   * Publishes the final findings report for a completed study, ensuring open-access compliance and data-sovereignty preservation.
   */
  export interface Params {
    readonly citationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataRepositoryUrl: ActionParam.PrimitiveType<'string'>;

    readonly doi: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPubliclyAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes the final findings report for a completed study, ensuring open-access compliance and data-sovereignty preservation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishFindingsReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishFindingsReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes the final findings report for a completed study, ensuring open-access compliance and data-sovereignty preservation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [citationCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dataRepositoryUrl
 * @param {ActionParam.PrimitiveType<"string">} doi
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPubliclyAccessible]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishFindingsReport extends ActionDefinition<publishFindingsReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishFindingsReport';
    description: 'Publishes the final findings report for a completed study, ensuring open-access compliance and data-sovereignty preservation.';
    displayName: 'Publish Findings Report';
    modifiedEntities: {
      FindingsReport: {
        created: true;
        modified: false;
      };
    };
    parameters: publishFindingsReport.ParamsDefinition;
    rid: 'ri.action.publish-findings-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-findings-report';

    signatures: publishFindingsReport.Signatures;
  };
  apiName: 'publishFindingsReport';
  type: 'action';
  unsanitizedApiName: 'publish-findings-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishFindingsReport: publishFindingsReport = {
  apiName: 'publishFindingsReport',
  type: 'action',
  unsanitizedApiName: 'publish-findings-report',
  osdkMetadata: $osdkMetadata,
};
