import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetSchema, type Target } from "./target.js";

export type PutTargetsRequest = {
  /** The name of the rule. */
  rule: string;
  /**
   * The name or ARN of the event bus associated with the rule. If you omit this, the default event
   * bus is used.
   */
  eventBusName?: string;
  /** The targets to update or add to the rule. */
  targets: Target[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putTargetsRequestSchema: Schema<PutTargetsRequest> = s.object<PutTargetsRequest>(
  {
    rule: s.string(),
    eventBusName: s.optional(s.string()),
    targets: s.array(s.lazy(() => targetSchema)),
    _keysMap: {
      rule: "Rule",
      eventBusName: "EventBusName",
      targets: "Targets",
    },
  },
  { additionalProperties: s.json() },
);
