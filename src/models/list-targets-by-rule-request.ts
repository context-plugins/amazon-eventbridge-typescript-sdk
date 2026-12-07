import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTargetsByRuleRequest = {
  /** The name of the rule. */
  rule: string;
  /**
   * The name or ARN of the event bus associated with the rule. If you omit this, the default event
   * bus is used.
   */
  eventBusName?: string;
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

export const listTargetsByRuleRequestSchema: Schema<ListTargetsByRuleRequest> =
  s.object<ListTargetsByRuleRequest>(
    {
      rule: s.string(),
      eventBusName: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        rule: "Rule",
        eventBusName: "EventBusName",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
