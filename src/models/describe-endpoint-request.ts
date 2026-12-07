import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeEndpointRequest = {
  /**
   * The name of the endpoint you want to get information about. For example,
   * "Name":"us-east-2-custom_bus_A-endpoint".
   */
  name: string;
  /**
   * The primary Region of the endpoint you want to get information about. For example "HomeRegion":
   * "us-east-1".
   */
  homeRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEndpointRequestSchema: Schema<DescribeEndpointRequest> =
  s.object<DescribeEndpointRequest>(
    {
      name: s.string(),
      homeRegion: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        homeRegion: "HomeRegion",
      },
    },
    { additionalProperties: s.json() },
  );
