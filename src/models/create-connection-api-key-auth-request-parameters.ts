import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateConnectionApiKeyAuthRequestParameters = {
  /** The name of the API key to use for authorization. */
  apiKeyName: string;
  /** The value for the API key to use for authorization. */
  apiKeyValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConnectionApiKeyAuthRequestParametersSchema: Schema<CreateConnectionApiKeyAuthRequestParameters> =
  s.object<CreateConnectionApiKeyAuthRequestParameters>(
    {
      apiKeyName: s.string(),
      apiKeyValue: s.string(),
      _keysMap: {
        apiKeyName: "ApiKeyName",
        apiKeyValue: "ApiKeyValue",
      },
    },
    { additionalProperties: s.json() },
  );
