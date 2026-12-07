import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpParameters = {
  /**
   * The path parameter values to be used to populate API Gateway API or EventBridge ApiDestination
   * path wildcards ("*").
   */
  pathParameterValues?: string[];
  /**
   * The headers that need to be sent as part of request invoking the API Gateway API or EventBridge
   * ApiDestination.
   */
  headerParameters?: Record<string, string>;
  /**
   * The query string keys/values that need to be sent as part of request invoking the API Gateway
   * API or EventBridge ApiDestination.
   */
  queryStringParameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpParametersSchema: Schema<HttpParameters> = s.object<HttpParameters>(
  {
    pathParameterValues: s.optional(s.array(s.string())),
    headerParameters: s.optional(s.record(s.string(), s.string())),
    queryStringParameters: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      pathParameterValues: "PathParameterValues",
      headerParameters: "HeaderParameters",
      queryStringParameters: "QueryStringParameters",
    },
  },
  { additionalProperties: s.json() },
);
