import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableRule = {
  AwsEventsEnableRule: "AWSEvents.EnableRule",
} as const;
export type XAmzTargetEnableRule =
  | (typeof XAmzTargetEnableRule)[keyof typeof XAmzTargetEnableRule]
  | (string & {});

export const xAmzTargetEnableRuleSchema: EnumSchema<XAmzTargetEnableRule> =
  s.enumOf<XAmzTargetEnableRule>(XAmzTargetEnableRule);
