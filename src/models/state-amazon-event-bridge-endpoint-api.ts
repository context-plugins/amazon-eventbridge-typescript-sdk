import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of event replication. */
export const StateAmazonEventBridgeEndpointApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateAmazonEventBridgeEndpointApi =
  | (typeof StateAmazonEventBridgeEndpointApi)[keyof typeof StateAmazonEventBridgeEndpointApi]
  | (string & {});

export const stateAmazonEventBridgeEndpointApiSchema: EnumSchema<StateAmazonEventBridgeEndpointApi> =
  s.enumOf<StateAmazonEventBridgeEndpointApi>(StateAmazonEventBridgeEndpointApi);
