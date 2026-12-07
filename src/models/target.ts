import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appSyncParametersSchema, type AppSyncParameters } from "./app-sync-parameters.js";
import { batchParametersSchema, type BatchParameters } from "./batch-parameters.js";
import { deadLetterConfigSchema, type DeadLetterConfig } from "./dead-letter-config.js";
import { ecsParametersSchema, type EcsParameters } from "./ecs-parameters.js";
import { httpParametersSchema, type HttpParameters } from "./http-parameters.js";
import { inputTransformerSchema, type InputTransformer } from "./input-transformer.js";
import { kinesisParametersSchema, type KinesisParameters } from "./kinesis-parameters.js";
import { redshiftDataParametersSchema, type RedshiftDataParameters } from "./redshift-data-parameters.js";
import { retryPolicySchema, type RetryPolicy } from "./retry-policy.js";
import { runCommandParametersSchema, type RunCommandParameters } from "./run-command-parameters.js";
import {
  sageMakerPipelineParametersSchema,
  type SageMakerPipelineParameters,
} from "./sage-maker-pipeline-parameters.js";
import { sqsParametersSchema, type SqsParameters } from "./sqs-parameters.js";

export type Target = {
  /**
   * The ID of the target within the specified rule. Use this ID to reference the target when
   * updating the rule. We recommend using a memorable and unique string.
   */
  id: string;
  /** The Amazon Resource Name (ARN) of the target. */
  arn: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role to be used for this target when the rule is
   * triggered. If one rule triggers multiple targets, you can use a different IAM role for each
   * target.
   */
  roleArn?: string;
  /**
   * Valid JSON text passed to the target. In this case, nothing from the event itself is passed to
   * the target. For more information, see The JavaScript Object Notation (JSON) Data Interchange
   * Format.
   */
  input?: string;
  /**
   * The value of the JSONPath that is used for extracting part of the matched event when passing it
   * to the target. You may use JSON dot notation or bracket notation. For more information about
   * JSON paths, see JSONPath.
   */
  inputPath?: string;
  inputTransformer?: InputTransformer;
  kinesisParameters?: KinesisParameters;
  runCommandParameters?: RunCommandParameters;
  ecsParameters?: EcsParameters;
  batchParameters?: BatchParameters;
  sqsParameters?: SqsParameters;
  httpParameters?: HttpParameters;
  redshiftDataParameters?: RedshiftDataParameters;
  sageMakerPipelineParameters?: SageMakerPipelineParameters;
  deadLetterConfig?: DeadLetterConfig;
  retryPolicy?: RetryPolicy;
  appSyncParameters?: AppSyncParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetSchema: Schema<Target> = s.object<Target>(
  {
    id: s.string(),
    arn: s.string(),
    roleArn: s.optional(s.string()),
    input: s.optional(s.string()),
    inputPath: s.optional(s.string()),
    inputTransformer: s.optional(s.lazy(() => inputTransformerSchema)),
    kinesisParameters: s.optional(s.lazy(() => kinesisParametersSchema)),
    runCommandParameters: s.optional(s.lazy(() => runCommandParametersSchema)),
    ecsParameters: s.optional(s.lazy(() => ecsParametersSchema)),
    batchParameters: s.optional(s.lazy(() => batchParametersSchema)),
    sqsParameters: s.optional(s.lazy(() => sqsParametersSchema)),
    httpParameters: s.optional(s.lazy(() => httpParametersSchema)),
    redshiftDataParameters: s.optional(s.lazy(() => redshiftDataParametersSchema)),
    sageMakerPipelineParameters: s.optional(s.lazy(() => sageMakerPipelineParametersSchema)),
    deadLetterConfig: s.optional(s.lazy(() => deadLetterConfigSchema)),
    retryPolicy: s.optional(s.lazy(() => retryPolicySchema)),
    appSyncParameters: s.optional(s.lazy(() => appSyncParametersSchema)),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      roleArn: "RoleArn",
      input: "Input",
      inputPath: "InputPath",
      inputTransformer: "InputTransformer",
      kinesisParameters: "KinesisParameters",
      runCommandParameters: "RunCommandParameters",
      ecsParameters: "EcsParameters",
      batchParameters: "BatchParameters",
      sqsParameters: "SqsParameters",
      httpParameters: "HttpParameters",
      redshiftDataParameters: "RedshiftDataParameters",
      sageMakerPipelineParameters: "SageMakerPipelineParameters",
      deadLetterConfig: "DeadLetterConfig",
      retryPolicy: "RetryPolicy",
      appSyncParameters: "AppSyncParameters",
    },
  },
  { additionalProperties: s.json() },
);
