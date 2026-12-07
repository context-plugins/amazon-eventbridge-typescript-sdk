import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunCommandTarget = {
  /** Can be either tag: tag-key or InstanceIds. */
  key: string;
  /**
   * If Key is tag: tag-key, Values is a list of tag values. If Key is InstanceIds, Values is a list
   * of Amazon EC2 instance IDs.
   */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runCommandTargetSchema: Schema<RunCommandTarget> = s.object<RunCommandTarget>(
  {
    key: s.string(),
    values: s.array(s.string()),
    _keysMap: {
      key: "Key",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
