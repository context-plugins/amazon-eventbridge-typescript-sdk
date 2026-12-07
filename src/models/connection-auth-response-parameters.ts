import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionApiKeyAuthResponseParametersSchema,
  type ConnectionApiKeyAuthResponseParameters,
} from "./connection-api-key-auth-response-parameters.js";
import {
  connectionBasicAuthResponseParametersSchema,
  type ConnectionBasicAuthResponseParameters,
} from "./connection-basic-auth-response-parameters.js";
import {
  connectionHttpParametersSchema,
  type ConnectionHttpParameters,
} from "./connection-http-parameters.js";
import {
  connectionOAuthResponseParametersSchema,
  type ConnectionOAuthResponseParameters,
} from "./connection-oauth-response-parameters.js";
import {
  describeConnectionConnectivityParametersSchema,
  type DescribeConnectionConnectivityParameters,
} from "./describe-connection-connectivity-parameters.js";

export type ConnectionAuthResponseParameters = {
  basicAuthParameters?: ConnectionBasicAuthResponseParameters;
  oAuthParameters?: ConnectionOAuthResponseParameters;
  apiKeyAuthParameters?: ConnectionApiKeyAuthResponseParameters;
  invocationHttpParameters?: ConnectionHttpParameters;
  connectivityParameters?: DescribeConnectionConnectivityParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionAuthResponseParametersSchema: Schema<ConnectionAuthResponseParameters> =
  s.object<ConnectionAuthResponseParameters>(
    {
      basicAuthParameters: s.optional(s.lazy(() => connectionBasicAuthResponseParametersSchema)),
      oAuthParameters: s.optional(s.lazy(() => connectionOAuthResponseParametersSchema)),
      apiKeyAuthParameters: s.optional(s.lazy(() => connectionApiKeyAuthResponseParametersSchema)),
      invocationHttpParameters: s.optional(s.lazy(() => connectionHttpParametersSchema)),
      connectivityParameters: s.optional(s.lazy(() => describeConnectionConnectivityParametersSchema)),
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
