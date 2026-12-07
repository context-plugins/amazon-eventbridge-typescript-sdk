import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonEventBridgeRulesApiSchema,
  type StateAmazonEventBridgeRulesApi,
} from "./state-amazon-event-bridge-rules-api.js";

export type DescribeRuleResponse = {
  /** The name of the rule. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the rule. */
  arn?: string;
  /**
   * The event pattern. For more information, see Events and Event Patterns in the Amazon
   * EventBridge User Guide .
   */
  eventPattern?: string;
  /** The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)". */
  scheduleExpression?: string;
  /** Specifies whether the rule is enabled or disabled. */
  state?: StateAmazonEventBridgeRulesApi;
  /** The description of the rule. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the IAM role associated with the rule. */
  roleArn?: string;
  /**
   * If this is a managed rule, created by an Amazon Web Services service on your behalf, this field
   * displays the principal name of the Amazon Web Services service that created the rule.
   */
  managedBy?: string;
  /** The name of the event bus associated with the rule. */
  eventBusName?: string;
  /**
   * The account ID of the user that created the rule. If you use PutRule to put a rule on an event
   * bus in another account, the other account is the owner of the rule, and the rule ARN includes
   * the account ID for that account. However, the value for CreatedBy is the account ID as the
   * account that created the rule in the other account.
   */
  createdBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRuleResponseSchema: Schema<DescribeRuleResponse> = s.object<DescribeRuleResponse>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    eventPattern: s.optional(s.string()),
    scheduleExpression: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonEventBridgeRulesApiSchema)),
    description: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    managedBy: s.optional(s.string()),
    eventBusName: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      eventPattern: "EventPattern",
      scheduleExpression: "ScheduleExpression",
      state: "State",
      description: "Description",
      roleArn: "RoleArn",
      managedBy: "ManagedBy",
      eventBusName: "EventBusName",
      createdBy: "CreatedBy",
    },
  },
  { additionalProperties: s.json() },
);
