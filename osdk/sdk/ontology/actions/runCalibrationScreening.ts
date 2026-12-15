import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runCalibrationScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibrationStandard: {
      displayName: 'CalibrationStandard';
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
    deviationPercent: {
      displayName: 'DeviationPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    instrumentModel: {
      displayName: 'InstrumentModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPass: {
      displayName: 'IsPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibratedAt: {
      displayName: 'LastCalibratedAt';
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
   * Executes instrument calibration screening against the applicable standard and records deviation.
   */
  export interface Params {
    readonly calibrationStandard: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviationPercent: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentModel: ActionParam.PrimitiveType<'string'>;

    readonly isPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes instrument calibration screening against the applicable standard and records deviation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runCalibrationScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runCalibrationScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes instrument calibration screening against the applicable standard and records deviation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} calibrationStandard
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} deviationPercent
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentModel
 * @param {ActionParam.PrimitiveType<"boolean">} [isPass]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibratedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runCalibrationScreening extends ActionDefinition<runCalibrationScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runCalibrationScreening';
    description: 'Executes instrument calibration screening against the applicable standard and records deviation.';
    displayName: 'Run Calibration Screening';
    modifiedEntities: {
      InstrumentCalibration: {
        created: true;
        modified: false;
      };
    };
    parameters: runCalibrationScreening.ParamsDefinition;
    rid: 'ri.action.run-calibration-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-calibration-screening';

    signatures: runCalibrationScreening.Signatures;
  };
  apiName: 'runCalibrationScreening';
  type: 'action';
  unsanitizedApiName: 'run-calibration-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const runCalibrationScreening: runCalibrationScreening = {
  apiName: 'runCalibrationScreening',
  type: 'action',
  unsanitizedApiName: 'run-calibration-screening',
  osdkMetadata: $osdkMetadata,
};
