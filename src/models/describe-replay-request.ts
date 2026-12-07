import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeReplayRequest = {
  /** The name of the replay to retrieve. */
  replayName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplayRequestSchema: Schema<DescribeReplayRequest> = s.object<DescribeReplayRequest>(
  {
    replayName: s.string(),
    _keysMap: {
      replayName: "ReplayName",
    },
  },
  { additionalProperties: s.json() },
);
