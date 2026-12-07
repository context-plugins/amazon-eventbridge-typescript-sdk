import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRuleRequest = {
  /** The name of the rule. */
  name: string;
  /**
   * The name or ARN of the event bus associated with the rule. If you omit this, the default event
   * bus is used.
   */
  eventBusName?: string;
  /**
   * If this is a managed rule, created by an Amazon Web Services service on your behalf, you must
   * specify Force as True to delete the rule. This parameter is ignored for rules that are not
   * managed rules. You can check whether a rule is a managed rule by using DescribeRule or
   * ListRules and checking the ManagedBy field of the response.
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRuleRequestSchema: Schema<DeleteRuleRequest> = s.object<DeleteRuleRequest>(
  {
    name: s.string(),
    eventBusName: s.optional(s.string()),
    force: s.optional(s.boolean()),
    _keysMap: {
      name: "Name",
      eventBusName: "EventBusName",
      force: "Force",
    },
  },
  { additionalProperties: s.json() },
);
