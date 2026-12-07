import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPartnerEventSourcesRequest = {
  /**
   * If you specify this, the results are limited to only those partner event sources that start
   * with the string you specify.
   */
  namePrefix: string;
  /**
   * The token returned by a previous call, which you can use to retrieve the next set of results.
   * The value of nextToken is a unique pagination token for each page. To retrieve the next page of
   * results, make the call again using the returned token. Keep all other arguments unchanged.
   * Using an expired pagination token results in an HTTP 400 InvalidToken error.
   */
  nextToken?: string;
  /**
   * pecifying this limits the number of results returned by this operation. The operation also
   * returns a NextToken which you can use in a subsequent operation to retrieve the next set of
   * results.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPartnerEventSourcesRequestSchema: Schema<ListPartnerEventSourcesRequest> =
  s.object<ListPartnerEventSourcesRequest>(
    {
      namePrefix: s.string(),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        namePrefix: "NamePrefix",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
