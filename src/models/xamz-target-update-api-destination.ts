import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateApiDestination = {
  AwsEventsUpdateApiDestination: "AWSEvents.UpdateApiDestination",
} as const;
export type XAmzTargetUpdateApiDestination =
  | (typeof XAmzTargetUpdateApiDestination)[keyof typeof XAmzTargetUpdateApiDestination]
  | (string & {});

export const xAmzTargetUpdateApiDestinationSchema: EnumSchema<XAmzTargetUpdateApiDestination> =
  s.enumOf<XAmzTargetUpdateApiDestination>(XAmzTargetUpdateApiDestination);
