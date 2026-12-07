import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectivityResourceConfigurationArnSchema,
  type ConnectivityResourceConfigurationArn,
} from "./connectivity-resource-configuration-arn.js";

export type ConnectivityResourceParameters = {
  resourceParameters: ConnectivityResourceConfigurationArn;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectivityResourceParametersSchema: Schema<ConnectivityResourceParameters> =
  s.object<ConnectivityResourceParameters>(
    {
      resourceParameters: connectivityResourceConfigurationArnSchema,
      _keysMap: {
        resourceParameters: "ResourceParameters",
      },
    },
    { additionalProperties: s.json() },
  );
