import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeauthorizeConnectionRequest = {
  /** The name of the connection to remove authorization from. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deauthorizeConnectionRequestSchema: Schema<DeauthorizeConnectionRequest> =
  s.object<DeauthorizeConnectionRequest>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
