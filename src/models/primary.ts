import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Primary = {
  /**
   * The ARN of the health check used by the endpoint to determine whether failover is triggered.
   */
  healthCheck: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const primarySchema: Schema<Primary> = s.object<Primary>(
  {
    healthCheck: s.string(),
    _keysMap: {
      healthCheck: "HealthCheck",
    },
  },
  { additionalProperties: s.json() },
);
