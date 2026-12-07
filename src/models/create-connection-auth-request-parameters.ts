import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionHttpParametersSchema,
  type ConnectionHttpParameters,
} from "./connection-http-parameters.js";
import {
  connectivityResourceParametersSchema,
  type ConnectivityResourceParameters,
} from "./connectivity-resource-parameters.js";
import {
  createConnectionApiKeyAuthRequestParametersSchema,
  type CreateConnectionApiKeyAuthRequestParameters,
} from "./create-connection-api-key-auth-request-parameters.js";
import {
  createConnectionBasicAuthRequestParametersSchema,
  type CreateConnectionBasicAuthRequestParameters,
} from "./create-connection-basic-auth-request-parameters.js";
import {
  createConnectionOAuthRequestParametersSchema,
  type CreateConnectionOAuthRequestParameters,
} from "./create-connection-oauth-request-parameters.js";

export type CreateConnectionAuthRequestParameters = {
  basicAuthParameters?: CreateConnectionBasicAuthRequestParameters;
  oAuthParameters?: CreateConnectionOAuthRequestParameters;
  apiKeyAuthParameters?: CreateConnectionApiKeyAuthRequestParameters;
  invocationHttpParameters?: ConnectionHttpParameters;
  connectivityParameters?: ConnectivityResourceParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConnectionAuthRequestParametersSchema: Schema<CreateConnectionAuthRequestParameters> =
  s.object<CreateConnectionAuthRequestParameters>(
    {
      basicAuthParameters: s.optional(s.lazy(() => createConnectionBasicAuthRequestParametersSchema)),
      oAuthParameters: s.optional(s.lazy(() => createConnectionOAuthRequestParametersSchema)),
      apiKeyAuthParameters: s.optional(s.lazy(() => createConnectionApiKeyAuthRequestParametersSchema)),
      invocationHttpParameters: s.optional(s.lazy(() => connectionHttpParametersSchema)),
      connectivityParameters: s.optional(s.lazy(() => connectivityResourceParametersSchema)),
      _keysMap: {
        basicAuthParameters: "BasicAuthParameters",
        oAuthParameters: "OAuthParameters",
        apiKeyAuthParameters: "ApiKeyAuthParameters",
        invocationHttpParameters: "InvocationHttpParameters",
        connectivityParameters: "ConnectivityParameters",
      },
    },
    { additionalProperties: s.json() },
  );
