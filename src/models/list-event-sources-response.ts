import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSourceSchema, type EventSource } from "./event-source.js";

export type ListEventSourcesResponse = {
  /** The list of event sources. */
  eventSources?: EventSource[];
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

export const listEventSourcesResponseSchema: Schema<ListEventSourcesResponse> =
  s.object<ListEventSourcesResponse>(
    {
      eventSources: s.optional(s.array(s.lazy(() => eventSourceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        eventSources: "EventSources",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
