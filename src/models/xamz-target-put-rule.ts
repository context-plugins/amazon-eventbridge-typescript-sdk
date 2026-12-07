import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRule = {
  AwsEventsPutRule: "AWSEvents.PutRule",
} as const;
export type XAmzTargetPutRule = (typeof XAmzTargetPutRule)[keyof typeof XAmzTargetPutRule] | (string & {});

export const xAmzTargetPutRuleSchema: EnumSchema<XAmzTargetPutRule> =
  s.enumOf<XAmzTargetPutRule>(XAmzTargetPutRule);
