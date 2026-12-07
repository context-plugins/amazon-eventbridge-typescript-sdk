import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVariantOmkasgSchema, type StateVariantOmkasg } from "./state-variant-omkasg.js";

export type Rule = {
  /** The name of the rule. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the rule. */
  arn?: string;
  /**
   * The event pattern of the rule. For more information, see Events and Event Patterns in the
   * Amazon EventBridge User Guide .
   */
  eventPattern?: string;
  /**
   * The state of the rule. Valid values include: DISABLED: The rule is disabled. EventBridge does
   * not match any events against the rule. ENABLED: The rule is enabled. EventBridge matches events
   * against the rule, except for Amazon Web Services management events delivered through
   * CloudTrail. ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS: The rule is enabled for all events,
   * including Amazon Web Services management events delivered through CloudTrail. Management events
   * provide visibility into management operations that are performed on resources in your Amazon
   * Web Services account. These are also know
   */
  state?: StateVariantOmkasg;
  /** The description of the rule. */
  description?: string;
  /**
   * The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)". For more
   * information, see Creating an Amazon EventBridge rule that runs on a schedule.
   */
  scheduleExpression?: string;
  /**
   * The Amazon Resource Name (ARN) of the role that is used for target invocation. If you're
   * setting an event bus in another account as the target and that account granted permission to
   * your account through an organization instead of directly by the account ID, you must specify a
   * RoleArn with proper permissions in the Target structure, instead of here in this parameter.
   */
  roleArn?: string;
  /**
   * If the rule was created on behalf of your account by an Amazon Web Services service, this field
   * displays the principal name of the service that created the rule.
   */
  managedBy?: string;
  /**
   * The name or ARN of the event bus associated with the rule. If you omit this, the default event
   * bus is used.
   */
  eventBusName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSchema: Schema<Rule> = s.object<Rule>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    eventPattern: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateVariantOmkasgSchema)),
    description: s.optional(s.string()),
    scheduleExpression: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    managedBy: s.optional(s.string()),
    eventBusName: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      eventPattern: "EventPattern",
      state: "State",
      description: "Description",
      scheduleExpression: "ScheduleExpression",
      roleArn: "RoleArn",
      managedBy: "ManagedBy",
      eventBusName: "EventBusName",
    },
  },
  { additionalProperties: s.json() },
);
