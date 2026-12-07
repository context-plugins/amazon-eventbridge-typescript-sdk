import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateConnectionApiKeyAuthRequestParameters = {
  /** The name of the API key to use for authorization. */
  apiKeyName?: string;
  /** The value associated with the API key to use for authorization. */
  apiKeyValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectionApiKeyAuthRequestParametersSchema: Schema<UpdateConnectionApiKeyAuthRequestParameters> =
  s.object<UpdateConnectionApiKeyAuthRequestParameters>(
    {
      apiKeyName: s.optional(s.string()),
      apiKeyValue: s.optional(s.string()),
      _keysMap: {
        apiKeyName: "ApiKeyName",
        apiKeyValue: "ApiKeyValue",
      },
    },
    { additionalProperties: s.json() },
  );
