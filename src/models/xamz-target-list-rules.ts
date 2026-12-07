import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRules = {
  AwsEventsListRules: "AWSEvents.ListRules",
} as const;
export type XAmzTargetListRules =
  | (typeof XAmzTargetListRules)[keyof typeof XAmzTargetListRules]
  | (string & {});

export const xAmzTargetListRulesSchema: EnumSchema<XAmzTargetListRules> =
  s.enumOf<XAmzTargetListRules>(XAmzTargetListRules);
