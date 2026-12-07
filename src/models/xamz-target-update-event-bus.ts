import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateEventBus = {
  AwsEventsUpdateEventBus: "AWSEvents.UpdateEventBus",
} as const;
export type XAmzTargetUpdateEventBus =
  | (typeof XAmzTargetUpdateEventBus)[keyof typeof XAmzTargetUpdateEventBus]
  | (string & {});

export const xAmzTargetUpdateEventBusSchema: EnumSchema<XAmzTargetUpdateEventBus> =
  s.enumOf<XAmzTargetUpdateEventBus>(XAmzTargetUpdateEventBus);
