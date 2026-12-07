import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputTransformer = {
  /**
   * Map of JSON paths to be extracted from the event. You can then insert these in the template in
   * InputTemplate to produce the output you want to be sent to the target. InputPathsMap is an
   * array key-value pairs, where each value is a valid JSON path. You can have as many as 100
   * key-value pairs. You must use JSON dot notation, not bracket notation. The keys cannot start
   * with "Amazon Web Services."
   */
  inputPathsMap?: Record<string, string>;
  /**
   * Input template where you specify placeholders that will be filled with the values of the keys
   * from InputPathsMap to customize the data sent to the target. Enclose each InputPathsMaps value
   * in brackets: value> If InputTemplate is a JSON object (surrounded by curly braces), the
   * following restrictions apply: The placeholder cannot be used as an object key. The following
   * example shows the syntax for using InputPathsMap and InputTemplate. "InputTransformer": {
   * "InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},
   * "InputTemplate": " is in state " } To have the InputTemplate
   */
  inputTemplate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputTransformerSchema: Schema<InputTransformer> = s.object<InputTransformer>(
  {
    inputPathsMap: s.optional(s.record(s.string(), s.string())),
    inputTemplate: s.string(),
    _keysMap: {
      inputPathsMap: "InputPathsMap",
      inputTemplate: "InputTemplate",
    },
  },
  { additionalProperties: s.json() },
);
