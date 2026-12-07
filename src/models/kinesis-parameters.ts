import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KinesisParameters = {
  /**
   * The JSON path to be extracted from the event and used as the partition key. For more
   * information, see Amazon Kinesis Streams Key Concepts in the Amazon Kinesis Streams Developer
   * Guide.
   */
  partitionKeyPath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisParametersSchema: Schema<KinesisParameters> = s.object<KinesisParameters>(
  {
    partitionKeyPath: s.string(),
    _keysMap: {
      partitionKeyPath: "PartitionKeyPath",
    },
  },
  { additionalProperties: s.json() },
);
