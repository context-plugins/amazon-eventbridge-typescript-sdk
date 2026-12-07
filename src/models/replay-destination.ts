import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplayDestination = {
  /**
   * The ARN of the event bus to replay event to. You can replay events only to the event bus
   * specified to create the archive.
   */
  arn: string;
  /** A list of ARNs for rules to replay events to. */
  filterArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replayDestinationSchema: Schema<ReplayDestination> = s.object<ReplayDestination>(
  {
    arn: s.string(),
    filterArns: s.optional(s.array(s.string())),
    _keysMap: {
      arn: "Arn",
      filterArns: "FilterArns",
    },
  },
  { additionalProperties: s.json() },
);
