import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonEventBridgeEndpointApiSchema,
  type StateAmazonEventBridgeEndpointApi,
} from "./state-amazon-event-bridge-endpoint-api.js";

export type ReplicationConfig = {
  /** The state of event replication. */
  state?: StateAmazonEventBridgeEndpointApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationConfigSchema: Schema<ReplicationConfig> = s.object<ReplicationConfig>(
  {
    state: s.optional(s.lazy(() => stateAmazonEventBridgeEndpointApiSchema)),
    _keysMap: {
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
