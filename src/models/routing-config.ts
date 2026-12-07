import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failoverConfigSchema, type FailoverConfig } from "./failover-config.js";

export type RoutingConfig = {
  failoverConfig: FailoverConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingConfigSchema: Schema<RoutingConfig> = s.object<RoutingConfig>(
  {
    failoverConfig: failoverConfigSchema,
    _keysMap: {
      failoverConfig: "FailoverConfig",
    },
  },
  { additionalProperties: s.json() },
);
