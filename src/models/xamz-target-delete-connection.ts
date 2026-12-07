import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteConnection = {
  AwsEventsDeleteConnection: "AWSEvents.DeleteConnection",
} as const;
export type XAmzTargetDeleteConnection =
  | (typeof XAmzTargetDeleteConnection)[keyof typeof XAmzTargetDeleteConnection]
  | (string & {});

export const xAmzTargetDeleteConnectionSchema: EnumSchema<XAmzTargetDeleteConnection> =
  s.enumOf<XAmzTargetDeleteConnection>(XAmzTargetDeleteConnection);
