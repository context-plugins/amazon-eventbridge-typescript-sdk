import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveTargetsRequest = {
  /** The name of the rule. */
  rule: string;
  /**
   * The name or ARN of the event bus associated with the rule. If you omit this, the default event
   * bus is used.
   */
  eventBusName?: string;
  /** The IDs of the targets to remove from the rule. */
  ids: string[];
  /**
   * If this is a managed rule, created by an Amazon Web Services service on your behalf, you must
   * specify Force as True to remove targets. This parameter is ignored for rules that are not
   * managed rules. You can check whether a rule is a managed rule by using DescribeRule or
   * ListRules and checking the ManagedBy field of the response.
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTargetsRequestSchema: Schema<RemoveTargetsRequest> = s.object<RemoveTargetsRequest>(
  {
    rule: s.string(),
    eventBusName: s.optional(s.string()),
    ids: s.array(s.string()),
    force: s.optional(s.boolean()),
    _keysMap: {
      rule: "Rule",
      eventBusName: "EventBusName",
      ids: "Ids",
      force: "Force",
    },
  },
  { additionalProperties: s.json() },
);
