import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionStateSchema, type ConnectionState } from "./connection-state.js";

export type ListConnectionsRequest = {
  /**
   * A name prefix to filter results returned. Only connections with a name that starts with the
   * prefix are returned.
   */
  namePrefix?: string;
  /** The state of the connection. */
  connectionState?: ConnectionState;
  /**
   * The token returned by a previous call, which you can use to retrieve the next set of results.
   * The value of nextToken is a unique pagination token for each page. To retrieve the next page of
   * results, make the call again using the returned token. Keep all other arguments unchanged.
   * Using an expired pagination token results in an HTTP 400 InvalidToken error.
   */
  nextToken?: string;
  /** The maximum number of connections to return. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectionsRequestSchema: Schema<ListConnectionsRequest> = s.object<ListConnectionsRequest>(
  {
    namePrefix: s.optional(s.string()),
    connectionState: s.optional(s.lazy(() => connectionStateSchema)),
    nextToken: s.optional(s.string()),
    limit: s.optional(s.int()),
    _keysMap: {
      namePrefix: "NamePrefix",
      connectionState: "ConnectionState",
      nextToken: "NextToken",
      limit: "Limit",
    },
  },
  { additionalProperties: s.json() },
);
