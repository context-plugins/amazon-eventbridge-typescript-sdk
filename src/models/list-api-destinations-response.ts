import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiDestinationSchema, type ApiDestination } from "./api-destination.js";

export type ListApiDestinationsResponse = {
  /** An array that includes information about each API destination. */
  apiDestinations?: ApiDestination[];
  /**
   * A token indicating there are more results available. If there are no more results, no token is
   * included in the response. The value of nextToken is a unique pagination token for each page. To
   * retrieve the next page of results, make the call again using the returned token. Keep all other
   * arguments unchanged. Using an expired pagination token results in an HTTP 400 InvalidToken
   * error.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApiDestinationsResponseSchema: Schema<ListApiDestinationsResponse> =
  s.object<ListApiDestinationsResponse>(
    {
      apiDestinations: s.optional(s.array(s.lazy(() => apiDestinationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        apiDestinations: "ApiDestinations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
