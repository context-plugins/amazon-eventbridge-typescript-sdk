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
  updateConnectionApiKeyAuthRequestParametersSchema,
  type UpdateConnectionApiKeyAuthRequestParameters,
} from "./update-connection-api-key-auth-request-parameters.js";
import {
  updateConnectionBasicAuthRequestParametersSchema,
  type UpdateConnectionBasicAuthRequestParameters,
} from "./update-connection-basic-auth-request-parameters.js";
import {
  updateConnectionOAuthRequestParametersSchema,
  type UpdateConnectionOAuthRequestParameters,
} from "./update-connection-oauth-request-parameters.js";

export type UpdateConnectionAuthRequestParameters = {
  basicAuthParameters?: UpdateConnectionBasicAuthRequestParameters;
  oAuthParameters?: UpdateConnectionOAuthRequestParameters;
  apiKeyAuthParameters?: UpdateConnectionApiKeyAuthRequestParameters;
  invocationHttpParameters?: ConnectionHttpParameters;
  connectivityParameters?: ConnectivityResourceParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectionAuthRequestParametersSchema: Schema<UpdateConnectionAuthRequestParameters> =
  s.object<UpdateConnectionAuthRequestParameters>(
    {
      basicAuthParameters: s.optional(s.lazy(() => updateConnectionBasicAuthRequestParametersSchema)),
      oAuthParameters: s.optional(s.lazy(() => updateConnectionOAuthRequestParametersSchema)),
      apiKeyAuthParameters: s.optional(s.lazy(() => updateConnectionApiKeyAuthRequestParametersSchema)),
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
