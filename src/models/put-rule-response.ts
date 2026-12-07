import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutRuleResponse = {
  /** The Amazon Resource Name (ARN) of the rule. */
  ruleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRuleResponseSchema: Schema<PutRuleResponse> = s.object<PutRuleResponse>(
  {
    ruleArn: s.optional(s.string()),
    _keysMap: {
      ruleArn: "RuleArn",
    },
  },
  { additionalProperties: s.json() },
);
