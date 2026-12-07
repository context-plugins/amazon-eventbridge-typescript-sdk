import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestEventPatternResponse = {
  /** Indicates whether the event matches the event pattern. */
  result?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testEventPatternResponseSchema: Schema<TestEventPatternResponse> =
  s.object<TestEventPatternResponse>(
    {
      result: s.optional(s.boolean()),
      _keysMap: {
        result: "Result",
      },
    },
    { additionalProperties: s.json() },
  );
