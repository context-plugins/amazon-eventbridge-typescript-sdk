import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the rule is enabled or disabled. */
export const StateAmazonEventBridgeRulesApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  EnabledWithAllCloudtrailManagementEvents: "ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS",
} as const;
export type StateAmazonEventBridgeRulesApi =
  | (typeof StateAmazonEventBridgeRulesApi)[keyof typeof StateAmazonEventBridgeRulesApi]
  | (string & {});

export const stateAmazonEventBridgeRulesApiSchema: EnumSchema<StateAmazonEventBridgeRulesApi> =
  s.enumOf<StateAmazonEventBridgeRulesApi>(StateAmazonEventBridgeRulesApi);
