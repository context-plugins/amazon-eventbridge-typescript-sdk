import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListConnections = {
  AwsEventsListConnections: "AWSEvents.ListConnections",
} as const;
export type XAmzTargetListConnections =
  | (typeof XAmzTargetListConnections)[keyof typeof XAmzTargetListConnections]
  | (string & {});

export const xAmzTargetListConnectionsSchema: EnumSchema<XAmzTargetListConnections> =
  s.enumOf<XAmzTargetListConnections>(XAmzTargetListConnections);
