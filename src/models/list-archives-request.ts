import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVariantUhazkkSchema, type StateVariantUhazkk } from "./state-variant-uhazkk.js";

export type ListArchivesRequest = {
  /**
   * A name prefix to filter the archives returned. Only archives with name that match the prefix
   * are returned.
   */
  namePrefix?: string;
  /** The ARN of the event source associated with the archive. */
  eventSourceArn?: string;
  /** The state of the archive. */
  state?: StateVariantUhazkk;
  /**
   * The token returned by a previous call, which you can use to retrieve the next set of results.
   * The value of nextToken is a unique pagination token for each page. To retrieve the next page of
   * results, make the call again using the returned token. Keep all other arguments unchanged.
   * Using an expired pagination token results in an HTTP 400 InvalidToken error.
   */
  nextToken?: string;
  /** The maximum number of results to return. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listArchivesRequestSchema: Schema<ListArchivesRequest> = s.object<ListArchivesRequest>(
  {
    namePrefix: s.optional(s.string()),
    eventSourceArn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateVariantUhazkkSchema)),
    nextToken: s.optional(s.string()),
    limit: s.optional(s.int()),
    _keysMap: {
      namePrefix: "NamePrefix",
      eventSourceArn: "EventSourceArn",
      state: "State",
      nextToken: "NextToken",
      limit: "Limit",
    },
  },
  { additionalProperties: s.json() },
);
