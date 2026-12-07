import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the launch type on which your task is running. The launch type that you specify here
 * must match one of the launch type (compatibilities) of the target task. The FARGATE value is
 * supported only in the Regions where Fargate with Amazon ECS is supported. For more information,
 * see Fargate on Amazon ECS in the Amazon Elastic Container Service Developer Guide.
 */
export const LaunchType = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
} as const;
export type LaunchType = (typeof LaunchType)[keyof typeof LaunchType] | (string & {});

export const launchTypeSchema: EnumSchema<LaunchType> = s.enumOf<LaunchType>(LaunchType);
