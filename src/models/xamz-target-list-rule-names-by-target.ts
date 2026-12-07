import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRuleNamesByTarget = {
  AwsEventsListRuleNamesByTarget: "AWSEvents.ListRuleNamesByTarget",
} as const;
export type XAmzTargetListRuleNamesByTarget =
  | (typeof XAmzTargetListRuleNamesByTarget)[keyof typeof XAmzTargetListRuleNamesByTarget]
  | (string & {});

export const xAmzTargetListRuleNamesByTargetSchema: EnumSchema<XAmzTargetListRuleNamesByTarget> =
  s.enumOf<XAmzTargetListRuleNamesByTarget>(XAmzTargetListRuleNamesByTarget);
