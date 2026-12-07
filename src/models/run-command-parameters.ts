import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runCommandTargetSchema, type RunCommandTarget } from "./run-command-target.js";

export type RunCommandParameters = {
  /**
   * Currently, we support including only one RunCommandTarget block, which specifies either an
   * array of InstanceIds or a tag.
   */
  runCommandTargets: RunCommandTarget[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runCommandParametersSchema: Schema<RunCommandParameters> = s.object<RunCommandParameters>(
  {
    runCommandTargets: s.array(s.lazy(() => runCommandTargetSchema)),
    _keysMap: {
      runCommandTargets: "RunCommandTargets",
    },
  },
  { additionalProperties: s.json() },
);
