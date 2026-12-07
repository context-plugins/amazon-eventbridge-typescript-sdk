import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPartnerEventSourceAccounts = {
  AwsEventsListPartnerEventSourceAccounts: "AWSEvents.ListPartnerEventSourceAccounts",
} as const;
export type XAmzTargetListPartnerEventSourceAccounts =
  | (typeof XAmzTargetListPartnerEventSourceAccounts)[keyof typeof XAmzTargetListPartnerEventSourceAccounts]
  | (string & {});

export const xAmzTargetListPartnerEventSourceAccountsSchema: EnumSchema<XAmzTargetListPartnerEventSourceAccounts> =
  s.enumOf<XAmzTargetListPartnerEventSourceAccounts>(XAmzTargetListPartnerEventSourceAccounts);
