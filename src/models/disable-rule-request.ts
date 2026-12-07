import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableRuleRequest = {
  /** The name of the rule. */
  name: string;
  /**
   * The name or ARN of the event bus associated with the rule. If you omit this, the default event
   * bus is used.
   */
  eventBusName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableRuleRequestSchema: Schema<DisableRuleRequest> = s.object<DisableRuleRequest>(
  {
    name: s.string(),
    eventBusName: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      eventBusName: "EventBusName",
    },
  },
  { additionalProperties: s.json() },
);
