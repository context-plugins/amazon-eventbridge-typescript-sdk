import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartReplay = {
  AwsEventsStartReplay: "AWSEvents.StartReplay",
} as const;
export type XAmzTargetStartReplay =
  | (typeof XAmzTargetStartReplay)[keyof typeof XAmzTargetStartReplay]
  | (string & {});

export const xAmzTargetStartReplaySchema: EnumSchema<XAmzTargetStartReplay> =
  s.enumOf<XAmzTargetStartReplay>(XAmzTargetStartReplay);
