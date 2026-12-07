import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeauthorizeConnection = {
  AwsEventsDeauthorizeConnection: "AWSEvents.DeauthorizeConnection",
} as const;
export type XAmzTargetDeauthorizeConnection =
  | (typeof XAmzTargetDeauthorizeConnection)[keyof typeof XAmzTargetDeauthorizeConnection]
  | (string & {});

export const xAmzTargetDeauthorizeConnectionSchema: EnumSchema<XAmzTargetDeauthorizeConnection> =
  s.enumOf<XAmzTargetDeauthorizeConnection>(XAmzTargetDeauthorizeConnection);
