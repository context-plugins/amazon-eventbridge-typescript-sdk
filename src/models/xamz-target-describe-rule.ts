import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRule = {
  AwsEventsDescribeRule: "AWSEvents.DescribeRule",
} as const;
export type XAmzTargetDescribeRule =
  | (typeof XAmzTargetDescribeRule)[keyof typeof XAmzTargetDescribeRule]
  | (string & {});

export const xAmzTargetDescribeRuleSchema: EnumSchema<XAmzTargetDescribeRule> =
  s.enumOf<XAmzTargetDescribeRule>(XAmzTargetDescribeRule);
