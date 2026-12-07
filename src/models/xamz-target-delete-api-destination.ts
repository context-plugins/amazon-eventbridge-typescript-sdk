import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteApiDestination = {
  AwsEventsDeleteApiDestination: "AWSEvents.DeleteApiDestination",
} as const;
export type XAmzTargetDeleteApiDestination =
  | (typeof XAmzTargetDeleteApiDestination)[keyof typeof XAmzTargetDeleteApiDestination]
  | (string & {});

export const xAmzTargetDeleteApiDestinationSchema: EnumSchema<XAmzTargetDeleteApiDestination> =
  s.enumOf<XAmzTargetDeleteApiDestination>(XAmzTargetDeleteApiDestination);
