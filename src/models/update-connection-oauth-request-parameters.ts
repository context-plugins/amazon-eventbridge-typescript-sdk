import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionHttpParametersSchema,
  type ConnectionHttpParameters,
} from "./connection-http-parameters.js";
import {
  httpMethodAmazonEventBridgeConnectionApiSchema,
  type HttpMethodAmazonEventBridgeConnectionApi,
} from "./http-method-amazon-event-bridge-connection-api.js";
import {
  updateConnectionOAuthClientRequestParametersSchema,
  type UpdateConnectionOAuthClientRequestParameters,
} from "./update-connection-oauth-client-request-parameters.js";

export type UpdateConnectionOAuthRequestParameters = {
  clientParameters?: UpdateConnectionOAuthClientRequestParameters;
  /** The URL to the authorization endpoint when OAuth is specified as the authorization type. */
  authorizationEndpoint?: string;
  /** The method used to connect to the HTTP endpoint. */
  httpMethod?: HttpMethodAmazonEventBridgeConnectionApi;
  oAuthHttpParameters?: ConnectionHttpParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectionOAuthRequestParametersSchema: Schema<UpdateConnectionOAuthRequestParameters> =
  s.object<UpdateConnectionOAuthRequestParameters>(
    {
      clientParameters: s.optional(s.lazy(() => updateConnectionOAuthClientRequestParametersSchema)),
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
