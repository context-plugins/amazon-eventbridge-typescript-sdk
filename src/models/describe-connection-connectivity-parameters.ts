import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeConnectionResourceParametersSchema,
  type DescribeConnectionResourceParameters,
} from "./describe-connection-resource-parameters.js";

export type DescribeConnectionConnectivityParameters = {
  resourceParameters: DescribeConnectionResourceParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectionConnectivityParametersSchema: Schema<DescribeConnectionConnectivityParameters> =
  s.object<DescribeConnectionConnectivityParameters>(
    {
      resourceParameters: describeConnectionResourceParametersSchema,
      _keysMap: {
        resourceParameters: "ResourceParameters",
      },
    },
    { additionalProperties: s.json() },
  );
