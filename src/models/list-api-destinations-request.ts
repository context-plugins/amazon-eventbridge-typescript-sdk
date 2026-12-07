import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListApiDestinationsRequest = {
  /**
   * A name prefix to filter results returned. Only API destinations with a name that starts with
   * the prefix are returned.
   */
  namePrefix?: string;
  /** The ARN of the connection specified for the API destination. */
  connectionArn?: string;
  /**
   * The token returned by a previous call, which you can use to retrieve the next set of results.
   * The value of nextToken is a unique pagination token for each page. To retrieve the next page of
   * results, make the call again using the returned token. Keep all other arguments unchanged.
   * Using an expired pagination token results in an HTTP 400 InvalidToken error.
   */
  nextToken?: string;
  /** The maximum number of API destinations to include in the response. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApiDestinationsRequestSchema: Schema<ListApiDestinationsRequest> =
  s.object<ListApiDestinationsRequest>(
    {
      namePrefix: s.optional(s.string()),
      connectionArn: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        namePrefix: "NamePrefix",
        connectionArn: "ConnectionArn",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
