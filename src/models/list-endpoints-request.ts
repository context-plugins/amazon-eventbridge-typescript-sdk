import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListEndpointsRequest = {
  /**
   * A value that will return a subset of the endpoints associated with this account. For example,
   * "NamePrefix": "ABC" will return all endpoints with "ABC" in the name.
   */
  namePrefix?: string;
  /**
   * The primary Region of the endpoints associated with this account. For example "HomeRegion":
   * "us-east-1".
   */
  homeRegion?: string;
  /**
   * The token returned by a previous call, which you can use to retrieve the next set of results.
   * The value of nextToken is a unique pagination token for each page. To retrieve the next page of
   * results, make the call again using the returned token. Keep all other arguments unchanged.
   * Using an expired pagination token results in an HTTP 400 InvalidToken error.
   */
  nextToken?: string;
  /** The maximum number of results returned by the call. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEndpointsRequestSchema: Schema<ListEndpointsRequest> = s.object<ListEndpointsRequest>(
  {
    namePrefix: s.optional(s.string()),
    homeRegion: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      namePrefix: "NamePrefix",
      homeRegion: "HomeRegion",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
