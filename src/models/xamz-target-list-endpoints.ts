import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEndpoints = {
  AwsEventsListEndpoints: "AWSEvents.ListEndpoints",
} as const;
export type XAmzTargetListEndpoints =
  | (typeof XAmzTargetListEndpoints)[keyof typeof XAmzTargetListEndpoints]
  | (string & {});

export const xAmzTargetListEndpointsSchema: EnumSchema<XAmzTargetListEndpoints> =
  s.enumOf<XAmzTargetListEndpoints>(XAmzTargetListEndpoints);
