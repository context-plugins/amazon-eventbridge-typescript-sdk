import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";

export type PutPermissionRequest = {
  /**
   * The name of the event bus associated with the rule. If you omit this, the default event bus is
   * used.
   */
  eventBusName?: string;
  /** The action that you are enabling the other account to perform. */
  action?: string;
  /**
   * The 12-digit Amazon Web Services account ID that you are permitting to put events to your
   * default event bus. Specify "*" to permit any account to put events to your default event bus.
   * If you specify "*" without specifying Condition, avoid creating rules that may match
   * undesirable events. To create more secure rules, make sure that the event pattern for each rule
   * contains an account field with a specific account ID from which to receive events. Rules with
   * an account field do not match any events sent from other accounts.
   */
  principal?: string;
  /**
   * An identifier string for the external account that you are granting permissions to. If you
   * later want to revoke the permission for this external account, specify this StatementId when
   * you run RemovePermission. Each StatementId must be unique.
   */
  statementId?: string;
  condition?: Condition;
  /**
   * A JSON string that describes the permission policy statement. You can include a Policy
   * parameter in the request instead of using the StatementId, Action, Principal, or Condition
   * parameters.
   */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putPermissionRequestSchema: Schema<PutPermissionRequest> = s.object<PutPermissionRequest>(
  {
    eventBusName: s.optional(s.string()),
    action: s.optional(s.string()),
    principal: s.optional(s.string()),
    statementId: s.optional(s.string()),
    condition: s.optional(s.lazy(() => conditionSchema)),
    policy: s.optional(s.string()),
    _keysMap: {
      eventBusName: "EventBusName",
      action: "Action",
      principal: "Principal",
      statementId: "StatementId",
      condition: "Condition",
      policy: "Policy",
    },
  },
  { additionalProperties: s.json() },
);
