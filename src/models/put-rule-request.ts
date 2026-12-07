import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVariantOmkasgSchema, type StateVariantOmkasg } from "./state-variant-omkasg.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutRuleRequest = {
  /** The name of the rule that you are creating or updating. */
  name: string;
  /** The scheduling expression. For example, "cron(0 20 * * ? *)" or "rate(5 minutes)". */
  scheduleExpression?: string;
  /**
   * The event pattern. For more information, see Amazon EventBridge event patterns in the Amazon
   * EventBridge User Guide .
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
  /** A description of the rule. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role associated with the rule. If you're setting an
   * event bus in another account as the target and that account granted permission to your account
   * through an organization instead of directly by the account ID, you must specify a RoleArn with
   * proper permissions in the Target structure, instead of here in this parameter.
   */
  roleArn?: string;
  /** The list of key-value pairs to associate with the rule. */
  tags?: Tag[];
  /**
   * The name or ARN of the event bus to associate with this rule. If you omit this, the default
   * event bus is used.
   */
  eventBusName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRuleRequestSchema: Schema<PutRuleRequest> = s.object<PutRuleRequest>(
  {
    name: s.string(),
    scheduleExpression: s.optional(s.string()),
    eventPattern: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateVariantOmkasgSchema)),
    description: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    eventBusName: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      scheduleExpression: "ScheduleExpression",
      eventPattern: "EventPattern",
      state: "State",
      description: "Description",
      roleArn: "RoleArn",
      tags: "Tags",
      eventBusName: "EventBusName",
    },
  },
  { additionalProperties: s.json() },
);
