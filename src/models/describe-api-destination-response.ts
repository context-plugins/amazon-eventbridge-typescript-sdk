import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiDestinationStateDescribeApiDestinationResponseSchema,
  type ApiDestinationStateDescribeApiDestinationResponse,
} from "./api-destination-state-describe-api-destination-response.js";
import { httpMethodEnumSchema, type HttpMethodEnum } from "./http-method-enum.js";

export type DescribeApiDestinationResponse = {
  /** The ARN of the API destination retrieved. */
  apiDestinationArn?: string;
  /** The name of the API destination retrieved. */
  name?: string;
  /** The description for the API destination retrieved. */
  description?: string;
  /** The state of the API destination retrieved. */
  apiDestinationState?: ApiDestinationStateDescribeApiDestinationResponse;
  /** The ARN of the connection specified for the API destination retrieved. */
  connectionArn?: string;
  /** The URL to use to connect to the HTTP endpoint. */
  invocationEndpoint?: string;
  /** The method to use to connect to the HTTP endpoint. */
  httpMethod?: HttpMethodEnum;
  /**
   * The maximum number of invocations per second to specified for the API destination. Note that if
   * you set the invocation rate maximum to a value lower the rate necessary to send all events
   * received on to the destination HTTP endpoint, some events may not be delivered within the
   * 24-hour retry window. If you plan to set the rate lower than the rate necessary to deliver all
   * events, consider using a dead-letter queue to catch events that are not delivered within 24
   * hours.
   */
  invocationRateLimitPerSecond?: number;
  /** A time stamp for the time that the API destination was created. */
  creationTime?: Date;
  /** A time stamp for the time that the API destination was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApiDestinationResponseSchema: Schema<DescribeApiDestinationResponse> =
  s.object<DescribeApiDestinationResponse>(
    {
      apiDestinationArn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      apiDestinationState: s.optional(s.lazy(() => apiDestinationStateDescribeApiDestinationResponseSchema)),
      connectionArn: s.optional(s.string()),
      invocationEndpoint: s.optional(s.string()),
      httpMethod: s.optional(s.lazy(() => httpMethodEnumSchema)),
      invocationRateLimitPerSecond: s.optional(s.int()),
      creationTime: s.optional(s.dateTime()),
      lastModifiedTime: s.optional(s.dateTime()),
      _keysMap: {
        apiDestinationArn: "ApiDestinationArn",
        name: "Name",
        description: "Description",
        apiDestinationState: "ApiDestinationState",
        connectionArn: "ConnectionArn",
        invocationEndpoint: "InvocationEndpoint",
        httpMethod: "HttpMethod",
        invocationRateLimitPerSecond: "InvocationRateLimitPerSecond",
        creationTime: "CreationTime",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
