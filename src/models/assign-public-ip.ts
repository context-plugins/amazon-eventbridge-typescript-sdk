import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the task's elastic network interface receives a public IP address. You can
 * specify ENABLED only when LaunchType in EcsParameters is set to FARGATE.
 */
export const AssignPublicIp = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type AssignPublicIp = (typeof AssignPublicIp)[keyof typeof AssignPublicIp] | (string & {});

export const assignPublicIpSchema: EnumSchema<AssignPublicIp> = s.enumOf<AssignPublicIp>(AssignPublicIp);
