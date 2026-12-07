import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppSyncParameters = {
  /**
   * The GraphQL operation; that is, the query, mutation, or subscription to be parsed and executed
   * by the GraphQL service. For more information, see Operations in the AppSync User Guide.
   */
  graphQlOperation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appSyncParametersSchema: Schema<AppSyncParameters> = s.object<AppSyncParameters>(
  {
    graphQlOperation: s.optional(s.string()),
    _keysMap: {
      graphQlOperation: "GraphQLOperation",
    },
  },
  { additionalProperties: s.json() },
);
