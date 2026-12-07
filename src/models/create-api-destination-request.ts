import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpMethodCreateApiDestinationRequestSchema,
  type HttpMethodCreateApiDestinationRequest,
} from "./http-method-create-api-destination-request.js";

export type CreateApiDestinationRequest = {
  /** The name for the API destination to create. */
  name: string;
  /** A description for the API destination to create. */
  description?: string;
  /**
   * The ARN of the connection to use for the API destination. The destination endpoint must support
   * the authorization type specified for the connection.
   */
  connectionArn: string;
  /** The URL to the HTTP invocation endpoint for the API destination. */
  invocationEndpoint: string;
  /** The method to use for the request to the HTTP invocation endpoint. */
  httpMethod: HttpMethodCreateApiDestinationRequest;
  /** The maximum number of requests per second to send to the HTTP invocation endpoint. */
  invocationRateLimitPerSecond?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApiDestinationRequestSchema: Schema<CreateApiDestinationRequest> =
  s.object<CreateApiDestinationRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      connectionArn: s.string(),
      invocationEndpoint: s.string(),
      httpMethod: httpMethodCreateApiDestinationRequestSchema,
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
