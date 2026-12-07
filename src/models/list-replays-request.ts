import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVariantOgvheiSchema, type StateVariantOgvhei } from "./state-variant-ogvhei.js";

export type ListReplaysRequest = {
  /**
   * A name prefix to filter the replays returned. Only replays with name that match the prefix are
   * returned.
   */
  namePrefix?: string;
  /** The state of the replay. */
  state?: StateVariantOgvhei;
  /** The ARN of the archive from which the events are replayed. */
  eventSourceArn?: string;
  /**
   * The token returned by a previous call, which you can use to retrieve the next set of results.
   * The value of nextToken is a unique pagination token for each page. To retrieve the next page of
   * results, make the call again using the returned token. Keep all other arguments unchanged.
   * Using an expired pagination token results in an HTTP 400 InvalidToken error.
   */
  nextToken?: string;
  /** The maximum number of replays to retrieve. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReplaysRequestSchema: Schema<ListReplaysRequest> = s.object<ListReplaysRequest>(
  {
    namePrefix: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateVariantOgvheiSchema)),
    eventSourceArn: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    limit: s.optional(s.int()),
    _keysMap: {
      namePrefix: "NamePrefix",
      state: "State",
      eventSourceArn: "EventSourceArn",
      nextToken: "NextToken",
      limit: "Limit",
    },
  },
  { additionalProperties: s.json() },
);
