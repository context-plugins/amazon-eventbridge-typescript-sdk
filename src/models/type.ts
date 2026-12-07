import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of constraint. Use distinctInstance to ensure that each task in a particular group is
 * running on a different container instance. Use memberOf to restrict the selection to a group of
 * valid candidates.
 */
export const Type = {
  DistinctInstance: "distinctInstance",
  MemberOf: "memberOf",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
