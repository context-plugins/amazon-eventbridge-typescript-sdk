import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableRule = {
  AwsEventsDisableRule: "AWSEvents.DisableRule",
} as const;
export type XAmzTargetDisableRule =
  | (typeof XAmzTargetDisableRule)[keyof typeof XAmzTargetDisableRule]
  | (string & {});

export const xAmzTargetDisableRuleSchema: EnumSchema<XAmzTargetDisableRule> =
  s.enumOf<XAmzTargetDisableRule>(XAmzTargetDisableRule);
