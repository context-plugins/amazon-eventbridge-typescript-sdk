import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeApiDestinationRequest = {
  /** The name of the API destination to retrieve. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApiDestinationRequestSchema: Schema<DescribeApiDestinationRequest> =
  s.object<DescribeApiDestinationRequest>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
