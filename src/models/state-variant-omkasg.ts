import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the rule. Valid values include: DISABLED: The rule is disabled. EventBridge does not
 * match any events against the rule. ENABLED: The rule is enabled. EventBridge matches events
 * against the rule, except for Amazon Web Services management events delivered through CloudTrail.
 * ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS: The rule is enabled for all events, including
 * Amazon Web Services management events delivered through CloudTrail. Management events provide
 * visibility into management operations that are performed on resources in your Amazon Web Services
 * account. These are also know
 */
export const StateVariantOmkasg = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  EnabledWithAllCloudtrailManagementEvents: "ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS",
} as const;
export type StateVariantOmkasg = (typeof StateVariantOmkasg)[keyof typeof StateVariantOmkasg] | (string & {});

export const stateVariantOmkasgSchema: EnumSchema<StateVariantOmkasg> =
  s.enumOf<StateVariantOmkasg>(StateVariantOmkasg);
