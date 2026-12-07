import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetSchema, type Target } from "./target.js";

export type ListTargetsByRuleResponse = {
  /** The targets assigned to the rule. */
  targets?: Target[];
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

export const listTargetsByRuleResponseSchema: Schema<ListTargetsByRuleResponse> =
  s.object<ListTargetsByRuleResponse>(
    {
      targets: s.optional(s.array(s.lazy(() => targetSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        targets: "Targets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
