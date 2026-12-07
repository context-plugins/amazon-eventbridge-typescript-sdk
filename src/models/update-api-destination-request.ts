import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpMethodUpdateApiDestinationRequestSchema,
  type HttpMethodUpdateApiDestinationRequest,
} from "./http-method-update-api-destination-request.js";

export type UpdateApiDestinationRequest = {
  /** The name of the API destination to update. */
  name: string;
  /** The name of the API destination to update. */
  description?: string;
  /** The ARN of the connection to use for the API destination. */
  connectionArn?: string;
  /** The URL to the endpoint to use for the API destination. */
  invocationEndpoint?: string;
  /** The method to use for the API destination. */
  httpMethod?: HttpMethodUpdateApiDestinationRequest;
  /** The maximum number of invocations per second to send to the API destination. */
  invocationRateLimitPerSecond?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApiDestinationRequestSchema: Schema<UpdateApiDestinationRequest> =
  s.object<UpdateApiDestinationRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      connectionArn: s.optional(s.string()),
      invocationEndpoint: s.optional(s.string()),
      httpMethod: s.optional(s.lazy(() => httpMethodUpdateApiDestinationRequestSchema)),
      invocationRateLimitPerSecond: s.optional(s.int()),
      _keysMap: {
        name: "Name",
        description: "Description",
        connectionArn: "ConnectionArn",
        invocationEndpoint: "InvocationEndpoint",
        httpMethod: "HttpMethod",
        invocationRateLimitPerSecond: "InvocationRateLimitPerSecond",
      },
    },
    { additionalProperties: s.json() },
  );
