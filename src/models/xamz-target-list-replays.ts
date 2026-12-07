import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListReplays = {
  AwsEventsListReplays: "AWSEvents.ListReplays",
} as const;
export type XAmzTargetListReplays =
  | (typeof XAmzTargetListReplays)[keyof typeof XAmzTargetListReplays]
  | (string & {});

export const xAmzTargetListReplaysSchema: EnumSchema<XAmzTargetListReplays> =
  s.enumOf<XAmzTargetListReplays>(XAmzTargetListReplays);
