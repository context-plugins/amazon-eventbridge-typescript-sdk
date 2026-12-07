import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiDestinationStateSchema, type ApiDestinationState } from "./api-destination-state.js";
import { httpMethodEnumSchema, type HttpMethodEnum } from "./http-method-enum.js";

export type ApiDestination = {
  /** The ARN of the API destination. */
  apiDestinationArn?: string;
  /** The name of the API destination. */
  name?: string;
  /** The state of the API destination. */
  apiDestinationState?: ApiDestinationState;
  /** The ARN of the connection specified for the API destination. */
  connectionArn?: string;
  /** The URL to the endpoint for the API destination. */
  invocationEndpoint?: string;
  /** The method to use to connect to the HTTP endpoint. */
  httpMethod?: HttpMethodEnum;
  /** The maximum number of invocations per second to send to the HTTP endpoint. */
  invocationRateLimitPerSecond?: number;
  /** A time stamp for the time that the API destination was created. */
  creationTime?: Date;
  /** A time stamp for the time that the API destination was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiDestinationSchema: Schema<ApiDestination> = s.object<ApiDestination>(
  {
    apiDestinationArn: s.optional(s.string()),
    name: s.optional(s.string()),
    apiDestinationState: s.optional(s.lazy(() => apiDestinationStateSchema)),
    connectionArn: s.optional(s.string()),
    invocationEndpoint: s.optional(s.string()),
    httpMethod: s.optional(s.lazy(() => httpMethodEnumSchema)),
    invocationRateLimitPerSecond: s.optional(s.int()),
    creationTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    _keysMap: {
      apiDestinationArn: "ApiDestinationArn",
      name: "Name",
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
