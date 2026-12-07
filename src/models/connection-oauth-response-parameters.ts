import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionHttpParametersSchema,
  type ConnectionHttpParameters,
} from "./connection-http-parameters.js";
import {
  connectionOAuthClientResponseParametersSchema,
  type ConnectionOAuthClientResponseParameters,
} from "./connection-oauth-client-response-parameters.js";
import {
  httpMethodAmazonEventBridgeConnectionApiSchema,
  type HttpMethodAmazonEventBridgeConnectionApi,
} from "./http-method-amazon-event-bridge-connection-api.js";

export type ConnectionOAuthResponseParameters = {
  clientParameters?: ConnectionOAuthClientResponseParameters;
  /** The URL to the HTTP endpoint that authorized the request. */
  authorizationEndpoint?: string;
  /** The method used to connect to the HTTP endpoint. */
  httpMethod?: HttpMethodAmazonEventBridgeConnectionApi;
  oAuthHttpParameters?: ConnectionHttpParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionOAuthResponseParametersSchema: Schema<ConnectionOAuthResponseParameters> =
  s.object<ConnectionOAuthResponseParameters>(
    {
      clientParameters: s.optional(s.lazy(() => connectionOAuthClientResponseParametersSchema)),
      authorizationEndpoint: s.optional(s.string()),
      httpMethod: s.optional(s.lazy(() => httpMethodAmazonEventBridgeConnectionApiSchema)),
      oAuthHttpParameters: s.optional(s.lazy(() => connectionHttpParametersSchema)),
      _keysMap: {
        clientParameters: "ClientParameters",
        authorizationEndpoint: "AuthorizationEndpoint",
        httpMethod: "HttpMethod",
        oAuthHttpParameters: "OAuthHttpParameters",
      },
    },
    { additionalProperties: s.json() },
  );
