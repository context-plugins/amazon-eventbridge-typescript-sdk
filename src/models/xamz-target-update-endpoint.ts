import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateEndpoint = {
  AwsEventsUpdateEndpoint: "AWSEvents.UpdateEndpoint",
} as const;
export type XAmzTargetUpdateEndpoint =
  | (typeof XAmzTargetUpdateEndpoint)[keyof typeof XAmzTargetUpdateEndpoint]
  | (string & {});

export const xAmzTargetUpdateEndpointSchema: EnumSchema<XAmzTargetUpdateEndpoint> =
  s.enumOf<XAmzTargetUpdateEndpoint>(XAmzTargetUpdateEndpoint);
