import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to propagate the tags from the task definition to the task. If no value is
 * specified, the tags are not propagated. Tags can only be propagated to the task during task
 * creation. To add tags to a task after task creation, use the TagResource API action.
 */
export const PropagateTags = {
  TaskDefinition: "TASK_DEFINITION",
} as const;
export type PropagateTags = (typeof PropagateTags)[keyof typeof PropagateTags] | (string & {});

export const propagateTagsSchema: EnumSchema<PropagateTags> = s.enumOf<PropagateTags>(PropagateTags);
