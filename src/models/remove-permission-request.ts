import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemovePermissionRequest = {
  /**
   * The statement ID corresponding to the account that is no longer allowed to put events to the
   * default event bus.
   */
  statementId?: string;
  /** Specifies whether to remove all permissions. */
  removeAllPermissions?: boolean;
  /**
   * The name of the event bus to revoke permissions for. If you omit this, the default event bus is
   * used.
   */
  eventBusName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removePermissionRequestSchema: Schema<RemovePermissionRequest> =
  s.object<RemovePermissionRequest>(
    {
      statementId: s.optional(s.string()),
      removeAllPermissions: s.optional(s.boolean()),
      eventBusName: s.optional(s.string()),
      _keysMap: {
        statementId: "StatementId",
        removeAllPermissions: "RemoveAllPermissions",
        eventBusName: "EventBusName",
      },
    },
    { additionalProperties: s.json() },
  );
