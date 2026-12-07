import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Condition = {
  /** Specifies the type of condition. Currently the only supported value is StringEquals. */
  type: string;
  /**
   * Specifies the key for the condition. Currently the only supported key is aws:PrincipalOrgID.
   */
  key: string;
  /** Specifies the value for the key. Currently, this must be the ID of the organization. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionSchema: Schema<Condition> = s.object<Condition>(
  {
    type: s.string(),
    key: s.string(),
    value: s.string(),
    _keysMap: {
      type: "Type",
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
