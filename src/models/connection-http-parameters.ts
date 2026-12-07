import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionBodyParameterSchema, type ConnectionBodyParameter } from "./connection-body-parameter.js";
import {
  connectionHeaderParameterSchema,
  type ConnectionHeaderParameter,
} from "./connection-header-parameter.js";
import {
  connectionQueryStringParameterSchema,
  type ConnectionQueryStringParameter,
} from "./connection-query-string-parameter.js";

export type ConnectionHttpParameters = {
  /** Any additional header parameters for the connection. */
  headerParameters?: ConnectionHeaderParameter[];
  /** Any additional query string parameters for the connection. */
  queryStringParameters?: ConnectionQueryStringParameter[];
  /** Any additional body string parameters for the connection. */
  bodyParameters?: ConnectionBodyParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionHttpParametersSchema: Schema<ConnectionHttpParameters> =
  s.object<ConnectionHttpParameters>(
    {
      headerParameters: s.optional(s.array(s.lazy(() => connectionHeaderParameterSchema))),
      queryStringParameters: s.optional(s.array(s.lazy(() => connectionQueryStringParameterSchema))),
      bodyParameters: s.optional(s.array(s.lazy(() => connectionBodyParameterSchema))),
      _keysMap: {
        headerParameters: "HeaderParameters",
        queryStringParameters: "QueryStringParameters",
        bodyParameters: "BodyParameters",
      },
    },
    { additionalProperties: s.json() },
  );
