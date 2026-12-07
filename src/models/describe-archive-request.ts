import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeArchiveRequest = {
  /** The name of the archive to retrieve. */
  archiveName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeArchiveRequestSchema: Schema<DescribeArchiveRequest> = s.object<DescribeArchiveRequest>(
  {
    archiveName: s.string(),
    _keysMap: {
      archiveName: "ArchiveName",
    },
  },
  { additionalProperties: s.json() },
);
