import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateEventBus = {
  AwsEventsCreateEventBus: "AWSEvents.CreateEventBus",
} as const;
export type XAmzTargetCreateEventBus =
  | (typeof XAmzTargetCreateEventBus)[keyof typeof XAmzTargetCreateEventBus]
  | (string & {});

export const xAmzTargetCreateEventBusSchema: EnumSchema<XAmzTargetCreateEventBus> =
  s.enumOf<XAmzTargetCreateEventBus>(XAmzTargetCreateEventBus);
