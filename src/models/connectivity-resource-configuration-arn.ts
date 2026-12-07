import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectivityResourceConfigurationArn = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon VPC Lattice resource configuration for the
   * resource endpoint.
   */
  resourceConfigurationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectivityResourceConfigurationArnSchema: Schema<ConnectivityResourceConfigurationArn> =
  s.object<ConnectivityResourceConfigurationArn>(
    {
      resourceConfigurationArn: s.string(),
      _keysMap: {
        resourceConfigurationArn: "ResourceConfigurationArn",
      },
    },
    { additionalProperties: s.json() },
  );
