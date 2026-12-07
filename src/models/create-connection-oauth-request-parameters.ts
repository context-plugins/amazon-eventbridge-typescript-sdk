import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionHttpParametersSchema,
  type ConnectionHttpParameters,
} from "./connection-http-parameters.js";
import {
  createConnectionOAuthClientRequestParametersSchema,
  type CreateConnectionOAuthClientRequestParameters,
} from "./create-connection-oauth-client-request-parameters.js";
import {
  httpMethodCreateConnectionOAuthRequestParametersSchema,
  type HttpMethodCreateConnectionOAuthRequestParameters,
} from "./http-method-create-connection-oauth-request-parameters.js";

export type CreateConnectionOAuthRequestParameters = {
  clientParameters: CreateConnectionOAuthClientRequestParameters;
  /** The URL to the authorization endpoint when OAuth is specified as the authorization type. */
  authorizationEndpoint: string;
  /** The method to use for the authorization request. */
  httpMethod: HttpMethodCreateConnectionOAuthRequestParameters;
  oAuthHttpParameters?: ConnectionHttpParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConnectionOAuthRequestParametersSchema: Schema<CreateConnectionOAuthRequestParameters> =
  s.object<CreateConnectionOAuthRequestParameters>(
    {
      clientParameters: createConnectionOAuthClientRequestParametersSchema,
      authorizationEndpoint: s.string(),
      httpMethod: httpMethodCreateConnectionOAuthRequestParametersSchema,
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
