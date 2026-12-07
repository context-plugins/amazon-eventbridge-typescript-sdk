import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidEventPatternException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidEventPatternExceptionSchema: Schema<InvalidEventPatternException> =
  s.object<InvalidEventPatternException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
